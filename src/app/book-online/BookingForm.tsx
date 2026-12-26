'use client';

import { useMemo, useRef, useState, type FormEventHandler } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Swal from 'sweetalert2';
import { createBookingFormSchema, toApplianceKey, type BookingFormData, type BookingOptions } from '@/lib/booking';
import { BUSINESS_PHONE } from '@/lib/business';

const contactFields = [
  ['name', 'Full name', 'text', 'name', 'Your name'],
  ['phone', 'Phone number', 'tel', 'tel', '10-digit US phone number'],
  ['email', 'Email address', 'email', 'email', 'you@example.com'],
] as const;

const addressFields = [
  ['address', 'Service address', 'text', 'street-address', 'Street and number'],
  ['unitOrApt', 'Unit or Apt (optional)', 'text', 'address-line2', 'Apt, unit, or suite'],
  ['city', 'City', 'text', 'address-level2', 'City name'],
  ['state', 'State', 'text', 'address-level1', '2-letter state code'],
  ['zip', 'Service ZIP code', 'text', 'postal-code', '5-digit ZIP code'],
] as const;

const applianceDetailFields = [
  ['brand', 'Appliance brand (optional)', 'text', 'off', 'e.g. Whirlpool, Samsung, LG'],
  ['model', 'Appliance model (optional)', 'text', 'off', 'Model number'],
] as const;

const validationFields = [
  ['service', 'Service type', 0],
  ['appliance', 'Appliance', 0],
  ...contactFields.map(([name, label]) => [name, label, 1] as const),
  ...addressFields.map(([name, label]) => [name, label, 2] as const),
  ...applianceDetailFields.map(([name, label]) => [name, label, 2] as const),
  ['message', 'Problem description', 2],
  ['scheduledDate', 'Appointment date', 3],
  ['timeRange', 'Appointment time', 3],
  ['technicianId', 'Technician', 3],
] as const;

const stepTitles = ['Service and appliance', 'Contact details', 'Service address', 'Appointment'];
const lastStep = stepTitles.length - 1;
const isMobileBooking = () => window.matchMedia('(max-width: 767px)').matches;
const bookingMaxDate = () => {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth() + 2, 0).toISOString().slice(0, 10);
};
const appointmentSlots = ['8AM-11AM', '9AM-12PM', '10AM-1PM', '11AM-2PM', '12PM-3PM', '1PM-4PM', '2PM-5PM', '3PM-6PM', '4PM-7PM', '5PM-8PM'];
const formatAppointmentSlot = (slot: string) => slot.replace(/(\d+)(AM|PM)/g, '$1 $2').replace('-', ' – ');

export default function BookingForm({ initialAppliance, options }: { initialAppliance: string; options: BookingOptions }) {
  const [createdOrderNumber, setCreatedOrderNumber] = useState<string | null>(null);
  const [createdAppointment, setCreatedAppointment] = useState<{ date: string; time: string; technician: string } | null>(null);
  const [submitError, setSubmitError] = useState('');
  const [step, setStep] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [availability, setAvailability] = useState<{ id: number; name: string; slots: { timeSlot: string; available: boolean; past: boolean }[] }[]>([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const formRef = useRef<HTMLFormElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const idempotencyKey = useRef<string | null>(null);
  const selectedAppliance = options.applianceTypes.find(item => toApplianceKey(item.name) === toApplianceKey(initialAppliance))?.name ?? '';
  const schema = useMemo(() => createBookingFormSchema(options), [options]);
  const { register, handleSubmit, reset, trigger, getFieldState, watch, setValue, formState: { errors, isSubmitting } } = useForm<BookingFormData>({
    resolver: zodResolver(schema),
    shouldFocusError: false,
    defaultValues: {
      service: options.serviceTypes[0] ?? '',
      appliance: selectedAppliance,
      name: '', phone: '', email: '', brand: '', model: '', address: '', unitOrApt: '', city: '', state: '', zip: '', message: '',
      technicianId: 0, scheduledDate: '', timeRange: '',
    },
  });
  const selectedDate = watch('scheduledDate');
  const selectedTimeRange = watch('timeRange');
  const selectedTechnicianId = watch('technicianId');
  const selectedTechnician = availability.find(tech => tech.id === selectedTechnicianId)?.name ?? '';
  const today = new Date();
  const minMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const maxMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
  const calendarDays = (() => {
    const firstWeekday = (calendarMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
    return [...Array(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  })();
  const localDateValue = (year: number, month: number, day: number) => `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const chooseDate = (date: string) => {
    setValue('scheduledDate', date, { shouldValidate: true });
    setValue('timeRange', '', { shouldValidate: false });
    setValue('technicianId', 0, { shouldValidate: false });
    void loadAvailability(date);
  };

  const loadAvailability = async (date: string) => {
    if (!date) return;
    setAvailabilityLoading(true);
    try {
      const response = await fetch(`/api/bookings?date=${encodeURIComponent(date)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not load availability');
      setAvailability(data.technicians || []);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not load availability');
      setAvailability([]);
    } finally { setAvailabilityLoading(false); }
  };

  const goToStep = (nextStep: number) => {
    setStep(nextStep);
    stepHeadingRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    stepHeadingRef.current?.focus({ preventScroll: true });
  };

  const showValidationError = ([name, label, fieldStep]: typeof validationFields[number], message?: string) => {
    setSubmitError('');
    if (isMobileBooking()) {
      setStep(fieldStep);
      if (name === 'message' || applianceDetailFields.some(([fieldName]) => fieldName === name)) setDetailsOpen(true);
    }
    void Swal.fire({
      icon: 'error',
      titleText: label,
      text: name === 'zip'
        ? 'Enter a valid 5-digit ZIP code.'
        : message,
      confirmButtonText: 'Fix field',
      confirmButtonColor: '#00587c',
      width: '26rem',
      customClass: { popup: 'booking-validation-popup', confirmButton: 'booking-validation-confirm' },
      heightAuto: false,
      returnFocus: false,
      allowOutsideClick: false,
      didClose: () => {
        const field = formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`);
        if (!field) return;

        const visibleField = field.closest('.booking-field, .booking-option') ?? field;
        visibleField.scrollIntoView({ block: 'center', behavior: 'instant' });
        field.focus({ preventScroll: true });
      },
    });
  };

  const submit = async (values: BookingFormData) => {
    setSubmitError('');
    idempotencyKey.current ??= crypto.randomUUID();
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey.current },
        body: JSON.stringify(values),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok || !data.orderNumber) throw new Error(data.message || 'Submission failed');
      setCreatedOrderNumber(data.orderNumber);
      setCreatedAppointment({ date: values.scheduledDate, time: values.timeRange, technician: selectedTechnician });
      idempotencyKey.current = null;
      setStep(0);
      setDetailsOpen(false);
      reset();
    } catch (error) {
      setSubmitError(error instanceof Error && error.message !== 'Submission failed'
        ? error.message
        : `We couldn’t create your order. Please try again or call ${BUSINESS_PHONE}. Your details have been kept.`);
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const submitForm = handleSubmit(submit, (validationErrors) => {
    const firstInvalid = validationFields.find(([name]) => validationErrors[name]);
    if (firstInvalid) showValidationError(firstInvalid, validationErrors[firstInvalid[0]]?.message);
  });

  const handleFormSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    if (!isMobileBooking() || step === lastStep) {
      await submitForm(event);
      return;
    }

    event.preventDefault();
    const stepFields = validationFields.filter(([, , fieldStep]) => fieldStep === step);
    if (await trigger(stepFields.map(([name]) => name))) {
      goToStep(step + 1);
      return;
    }

    const firstInvalid = stepFields.find(([name]) => getFieldState(name).invalid);
    if (firstInvalid) showValidationError(firstInvalid, getFieldState(firstInvalid[0]).error?.message);
  };

  const renderFields = (fields: readonly (typeof contactFields[number] | typeof addressFields[number] | typeof applianceDetailFields[number])[]) =>
    fields.map(([name, label, type, autoComplete, placeholder]) => <div className="booking-field" key={name}>
      <label htmlFor={`booking-${name}`}>{label}</label>
      <input id={`booking-${name}`} type={type} autoComplete={autoComplete} placeholder={placeholder}
        inputMode={name === 'zip' ? 'numeric' : undefined} maxLength={name === 'zip' ? 20 : name === 'brand' ? 80 : name === 'phone' ? 30 : name === 'name' || name === 'unitOrApt' ? 120 : name === 'address' ? 500 : name === 'email' ? 254 : 100}
        aria-required={!['brand', 'model', 'unitOrApt'].includes(name)} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} {...register(name)} />
      {errors[name] && <p id={`${name}-error`} className="booking-error" role="alert">{errors[name]?.message}</p>}
    </div>);

  if (createdOrderNumber) return (
    <section className="booking-success" role="status" aria-live="polite">
      <i className="bi bi-check-circle-fill" aria-hidden="true" />
      <h2>Your order has been created.</h2>
      <p>Order #{createdOrderNumber} is confirmed for {createdAppointment?.date}, {createdAppointment?.time} with {createdAppointment?.technician}.</p>
      <button type="button" className="booking-submit" onClick={() => setCreatedOrderNumber(null)}>Create another request</button>
    </section>
  );

  return (
    <form ref={formRef} className="booking-form" onSubmit={handleFormSubmit} noValidate>
      <div className="booking-progress booking-mobile-only">
        <p>Step {step + 1} of {stepTitles.length}</p>
        <h2 ref={stepHeadingRef} tabIndex={-1} aria-live="polite">{stepTitles[step]}</h2>
      </div>
      <fieldset disabled={isSubmitting} className="booking-fields">
        <fieldset className="booking-section" data-step-active={step === 0}>
          <legend><span>01</span> Select service</legend>
          <div className="booking-options booking-service-options" data-invalid={!!errors.service}>
            {options.serviceTypes.map(service => <label className="booking-option" key={service}>
              <input type="radio" value={service} aria-describedby={errors.service ? 'service-error' : undefined} {...register('service')} />
              <span><i className="bi bi-check-circle-fill" aria-hidden="true" />{service}</span>
            </label>)}
          </div>
          {errors.service && <p id="service-error" className="booking-error" role="alert">{errors.service.message}</p>}
        </fieldset>

        <fieldset className="booking-section" data-step-active={step === 0}>
          <legend><span>02</span> Choose your appliance</legend>
          <div className="booking-options" data-invalid={!!errors.appliance}>
            {options.applianceTypes.map(appliance => <label className="booking-option" key={appliance.name}>
              <input type="radio" value={appliance.name} aria-describedby={errors.appliance ? 'appliance-error' : undefined} {...register('appliance')} />
              <span><i className="bi bi-check-circle-fill" aria-hidden="true" />{appliance.name}</span>
            </label>)}
          </div>
          {errors.appliance && <p id="appliance-error" className="booking-error" role="alert">{errors.appliance.message}</p>}
        </fieldset>

        <fieldset className="booking-section" data-step-active={step > 0}>
          <legend className="booking-desktop-only"><span>03</span> Enter your information</legend>
          <div className="booking-input-grid">
            <div className="booking-field-group" data-step-active={step === 1}>
              {renderFields(contactFields)}
            </div>
            <div className="booking-field-group" data-step-active={step === lastStep}>
              {renderFields(addressFields)}
              <button type="button" className="booking-details-toggle booking-mobile-only" aria-expanded={detailsOpen}
                aria-controls="booking-appliance-details" onClick={() => setDetailsOpen(!detailsOpen)}>
                {detailsOpen ? 'Hide extra details' : 'Add more details (optional)'}
              </button>
              <div id="booking-appliance-details" className="booking-field-group" data-step-active={detailsOpen}>
                {renderFields(applianceDetailFields)}
                <div className="booking-field booking-message">
                  <label htmlFor="booking-message">Tell us about the problem (optional)</label>
                  <textarea id="booking-message" rows={3} maxLength={3000} placeholder="What is happening with your appliance?"
                    aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} />
                  {errors.message && <p id="message-error" className="booking-error" role="alert">{errors.message.message}</p>}
                </div>
              </div>
            </div>
          </div>
        </fieldset>
        <fieldset className="booking-section" data-step-active={step === 3}>
          <legend className="booking-appointment-legend"><span>04</span> Choose your appointment</legend>
          <input id="booking-date" className="booking-date-input" type="hidden" {...register('scheduledDate')} />
          <div className="booking-appointment-grid">
            <section className="booking-appointment-column booking-date-column" aria-labelledby="booking-date-heading">
              <h3 id="booking-date-heading">Pick a date</h3>
              <p>Select the day that works for you.</p>
              <div className="booking-calendar" aria-label="Appointment calendar">
                <div className="booking-calendar-header">
                  <strong>{calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong>
                  <div>
                    <button type="button" aria-label="Previous month" disabled={calendarMonth <= minMonth}
                      onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))}>‹</button>
                    <button type="button" aria-label="Next month" disabled={calendarMonth >= maxMonth}
                      onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))}>›</button>
                  </div>
                </div>
                <div className="booking-calendar-weekdays">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => <span key={day}>{day}</span>)}</div>
                <div className="booking-calendar-grid">
                  {calendarDays.map((day, index) => {
                    if (!day) return <span key={`empty-${index}`} />;
                    const date = localDateValue(calendarMonth.getFullYear(), calendarMonth.getMonth(), day);
                    const disabled = date < today.toISOString().slice(0, 10);
                    return <button key={date} type="button" disabled={disabled} aria-pressed={selectedDate === date}
                      className={selectedDate === date ? 'selected' : ''} onClick={() => chooseDate(date)}>{day}</button>;
                  })}
                </div>
              </div>
              {errors.scheduledDate && <p className="booking-error" role="alert">{errors.scheduledDate.message}</p>}
            </section>

            <section className="booking-appointment-column" aria-labelledby="booking-time-heading">
              <h3 id="booking-time-heading">Choose a time</h3>
              <p>{selectedDate ? `Arrival windows for ${new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}.` : 'Select a date to see available arrival windows.'}</p>
              <div className="booking-slot-grid">
                {appointmentSlots.map(slot => {
                  const available = selectedDate && availability.some(tech => tech.slots.some(item => item.timeSlot === slot && item.available));
                  return <label className="booking-slot-card" key={slot} data-disabled={!selectedDate || !available}>
                    <input type="radio" value={slot} disabled={!selectedDate || !available} {...register('timeRange')} />
                    <span><strong>{formatAppointmentSlot(slot)}</strong><small>{!selectedDate ? 'Choose a date first' : available ? 'Available' : 'Fully booked'}</small></span>
                    {selectedTimeRange === slot && <i className="bi bi-check-circle-fill" aria-hidden="true" />}
                  </label>;
                })}
              </div>
            </section>

            <section className="booking-appointment-column" aria-labelledby="booking-technician-heading">
              <h3 id="booking-technician-heading">Select a technician</h3>
              <p>{selectedTimeRange ? 'Availability for your selected time.' : 'Choose a time to see available technicians.'}</p>
              {selectedTimeRange ? <div className="booking-technician-list">
                {availability.map(tech => {
                  const slot = tech.slots.find(item => item.timeSlot === selectedTimeRange);
                  return <label className="booking-technician-card" key={tech.id} data-disabled={!slot?.available}>
                    <input type="radio" value={tech.id} disabled={!slot?.available} {...register('technicianId', { setValueAs: value => Number(value) })} />
                    <span className="booking-technician-check"><i className="bi bi-check" aria-hidden="true" /></span>
                    <span><strong>{tech.name}</strong><small>Appliance technician</small></span>
                    <em>{slot?.available ? 'Available' : 'Booked'}</em>
                  </label>;
                })}
                <small className="booking-technician-count">{availability.filter(tech => tech.slots.find(item => item.timeSlot === selectedTimeRange)?.available).length} available · {availability.filter(tech => !tech.slots.find(item => item.timeSlot === selectedTimeRange)?.available).length} booked</small>
              </div> : <div className="booking-empty-selection">Technicians will appear after you choose a time.</div>}
            </section>
          </div>
          {availabilityLoading && <p className="booking-note">Loading available technicians…</p>}
          {selectedDate && selectedTimeRange && selectedTechnician && <div className="booking-appointment-summary">
            <strong>Your visit</strong><span>{selectedDate} · {selectedTimeRange} · {selectedTechnician}</span>
          </div>}
        </fieldset>
        <div data-step-active={step === lastStep}>
          <p className="booking-note">By submitting, you agree to be contacted about this service request. We’ll confirm availability with you before scheduling a visit.</p>
          {submitError && <p className="booking-error booking-submit-error" role="alert">{submitError}</p>}
        </div>
        <div className="booking-actions">
          {step > 0 && <button className="booking-previous booking-mobile-only" type="button" onClick={() => goToStep(step - 1)}>Back</button>}
          <button className="booking-submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
            {step === lastStep || isSubmitting
              ? (isSubmitting ? 'Sending request…' : 'Send service request')
              : <><span className="booking-desktop-only">Send service request</span><span className="booking-mobile-only">Continue</span></>}
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </fieldset>
    </form>
  );
}
