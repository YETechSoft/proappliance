import { BUSINESS_PHONE } from '@/lib/business';

export const navs = [
  {
    id: 2,
    name: 'About',
    link: '/about',
    active: false,
  },
  {
    id: 3,
    name: 'Services',
    link: '/services',
    active: false,
    children: [
      {
        id: 1,
        slug: 'refrigerator',
        name: 'Refrigerator Repair',
        link: '/services/refrigerator',
        active: false,
      },
      {
        id: 2,
        slug: 'cooktop',
        name: 'Cooktop Repair',
        link: '/services/cooktop',
        active: false,
      },
      {
        id: 3,
        slug: 'oven',
        name: 'Oven Repair',
        link: '/services/oven',
        active: false,
      },
      {
        id: 4,
        slug: 'dishwasher',
        name: 'Dishwasher Repair',
        link: '/services/dishwasher',
        active: false,
      },
      {
        id: 5,
        slug: 'microwave',
        name: 'Microwave Repair',
        link: '/services/microwave',
        active: false,
      },
      {
        id: 6,
        slug: 'stove',
        name: 'Stove Repair',
        link: '/services/stove',
        active: false,
      },
      {
        id: 7,
        slug: 'washer',
        name: 'Washer Repair',
        link: '/services/washer',
        active: false,
      },
      {
        id: 8,
        slug: 'dryer',
        name: 'Dryer Repair',
        link: '/services/dryer',
        active: false,
      },
      {
        id: 9,
        slug: 'ice-machine',
        name: 'Ice Machine Repair',
        link: '/services/ice-machine',
        active: false,
      },
      {
        id: 10,
        slug: 'range',
        name: 'Range Repair',
        link: '/services/range',
        active: false,
      },
      {
        id: 11,
        slug: 'wine-cooler',
        name: 'Wine Cooler Repair',
        link: '/services/wine-cooler',
        active: false,
      },
      {
        id: 12,
        slug: 'freezer',
        name: 'Freezer Repair',
        link: '/services/freezer',
        active: false,
      },
      {
        id: 13,
        slug: 'garbage-disposal',
        name: 'Garbage Disposal Repair',
        link: '/services/garbage-disposal',
        active: false,
      },
      {
        id: 14,
        slug: 'vent-hood',
        name: 'Vent Hood Repair',
        link: '/services/vent-hood',
        active: false,
      },
      {
        id: 15,
        slug: 'kitchen-exhaust-fan',
        name: 'Kitchen Exhaust Fan Repair',
        link: '/services/kitchen-exhaust-fan',
        active: false,
      },
      {
        id: 16,
        slug: 'range-hood-fan',
        name: 'Range Hood Fan Repair',
        link: '/services/range-hood-fan',
        active: false,
      },
      {
        id: 17,
        slug: 'downdraft',
        name: 'Downdraft Repair',
        link: '/services/downdraft',
        active: false,
      },
    ],
  },
  // {
  //   id: 4,
  //   name: 'Reviews',
  //   link: '/reviews',
  //   active: false,
  // },
  {
    id: 5,
    name: 'Brands',
    link: '/brands',
    active: false,
  },
  {
    id: 6,
    name: 'Blog',
    link: '/blog',
    active: false,
  },
  {
    id: 7,
    name: 'Privacy and Policy',
    link: '/privacy',
    active: false,
  },
  {
    id: 8,
    name: 'Contact',
    link: '/contact',
    active: false,
  },
];

export type NavigationItems  = typeof navs;

export const brands: { id: number; name: string; imgUrl?: string }[] = [
  {
    id: 1,
    name: 'Samsung',
    imgUrl: '/assets/img/brands/samsung-logo.png',
  },
  {
    id: 2,
    name: 'Bosch',
    imgUrl: '/assets/img/brands/bosch-logo.png',
  },
  {
    id: 3,
    name: 'LG',
    imgUrl: '/assets/img/brands/lg-logo-lg.png',
  },
  {
    id: 4,
    name: 'Electrolux',
    imgUrl: '/assets/img/brands/Electrolux-Logo.png',
  },
  {
    id: 5,
    name: 'Whirlpool',
    imgUrl: '/assets/img/brands/whirlpool-logo.png',
  },
  {
    id: 6,
    name: 'Kenmore',
    imgUrl: '/assets/img/brands/Kenmore-logo.png',
  },
  {
    id: 7,
    name: 'KitchenAid',
    imgUrl: '/assets/img/brands/kitchenaid-logo.jpg',
  },
  {
    id: 8,
    name: 'Maytag',
    imgUrl: '/assets/img/brands/2016_Maytag-logo.jpeg',
  },
  {
    id: 9,
    name: 'Dacor',
    imgUrl: '/assets/img/brands/dacor.png',
  },
  {
    id: 10,
    name: 'Amana',
    imgUrl: '/assets/img/brands/Amana-Logo.png',
  },
  {
    id: 11,
    name: 'Sub-Zero',
    imgUrl: '/assets/img/brands/logo-subzero.png',
  },
  {
    id: 12,
    name: 'Thermador',
    imgUrl: '/assets/img/brands/thermador-logo.webp',
  },
  {
    id: 13,
    name: 'Frigidaire',
    imgUrl: '/assets/img/brands/Frigidaire-Logo.png',
  },
  {
    id: 14,
    name: 'JennAir',
    imgUrl: '/assets/img/brands/source-jenn-air.jpg',
  },
  {
    id: 15,
    name: 'Viking',
    imgUrl: '/assets/img/brands/viking.png',
  },
  { id: 16, name: 'GE', imgUrl: '/assets/img/brands/GEA_Logo_Horiz_MediumBlue_SteelBlue.png' },
  { id: 17, name: 'Miele', imgUrl: '/assets/img/brands/Miele_Logo_M_Red_sRGB.png' },
  { id: 18, name: 'Wolf', imgUrl: '/assets/img/brands/Wolf_(logo).svg' },
  { id: 19, name: 'Fisher & Paykel', imgUrl: '/assets/img/brands/fisher-logo.png' },
  { id: 20, name: 'Speed Queen', imgUrl: '/assets/img/brands/speed-queen.png' },
  { id: 21, name: 'Hotpoint', imgUrl: '/assets/img/brands/hotpoint.png' },
  { id: 22, name: 'Haier', imgUrl: '/assets/img/brands/Haier_idT1ZV6_Vw_1.svg' },
  { id: 23, name: 'Café', imgUrl: '/assets/img/brands/cafe-logo.png' },
  { id: 24, name: 'Blomberg', imgUrl: '/assets/img/brands/blomberg-logo.svg' },
  { id: 25, name: 'Beko', imgUrl: '/assets/img/brands/bekoLogoBlueDesktop.svg' },
  { id: 26, name: 'Asko', imgUrl: '/assets/img/brands/asko.png' },
  { id: 27, name: 'Monogram', imgUrl: '/assets/img/brands/Monogram_id5xHUffxB_1.png' },
  { id: 28, name: 'Hisense', imgUrl: '/assets/img/brands/hisense.svg' },
  { id: 29, name: 'Danby', imgUrl: '/assets/img/brands/Danby%C2%AE_Logo_ProcBlue.jpeg' },
  { id: 30, name: 'Magic Chef', imgUrl: '/assets/img/brands/magic_chef.png' },
];

export const blogsShort = [
  {
    id: 1,
    imgUrl: '/assets/img/blog-img/blog-2.jpg',
    slug: 'first-blog',
    date: 'March 24, 2024',
    title: 'Reducing Refrigerator Energy Consumption: Expert Tips and Tricks',
    desc: 'Welcome to our comprehensive guide on reducing refrigerator energy consumption. At Pro Appliance Express, we understand the importance of energy efficiency in everyday ...',
  },
  {
    id: 2,
    imgUrl: '/assets/img/blog-img/blog-1.jpg',
    slug: 'second-blog',
    date: 'January 18, 2025',
    title: 'How to Effectively Unclog a Dishwasher that Isn’t Draining',
    desc: 'At our company, we understand the frustration that arises when your dishwasher fails to drain properly. A clogged dishwasher can disrupt your daily routine and leave you with a pile of dirty dishes. In this comprehensive guide, we will provide you with...',
  },
];

export const blogs = [
  {
    id: 1,
    imgUrl: '/assets/img/blog-img/blog-2.jpg',
    date: 'March 24, 2024',
    slug: 'first-blog',
    title: 'Reducing Refrigerator Energy Consumption: Expert Tips and Tricks',
    metaDescription: 'Learn how temperature settings, door seals, and routine maintenance can help your refrigerator use less energy and keep food cold.',
    h2Title1: 'Introduction',
    h2Title1_text:
      'Welcome to our comprehensive guide on reducing refrigerator energy consumption. At Pro Appliance Express, we understand the importance of energy efficiency in everyday appliances. In this article, we will share expert tips and tricks to help you minimize energy usage and optimize the performance of your refrigerator. By implementing these strategies, you can not only save money on your energy bills but also contribute to a greener environment.',
    blog_img: '/assets/img/blog-img/Refrigerator-repair.jpg',
    h3Title1: 'Understanding Refrigerator Energy Consumption',
    h3Title1_text:
      'Before we delve into the methods of reducing energy consumption, it’s crucial to understand how refrigerators utilize energy. Refrigerators are one of the most energy-intensive appliances in our homes, accounting for a significant portion of our overall energy usage. They work by removing heat from the interior compartment and expelling it outside, thereby keeping the contents cool.',
    h3Title2: 'Optimal Temperature Settings',
    h3Title2Text:
      'Setting the appropriate temperature for your refrigerator is the first step towards reducing energy consumption. We recommend keeping the refrigerator temperature between 35°F (1.7°C) and 38°F (3.3°C). Freezer temperature should be set at 0°F (-18°C) for optimal performance. Maintaining these temperature ranges ensures food safety while minimizing energy wastage.',
    h3Title3: 'Efficient Organization and Maintenance',
    h3Title3Text:
      'Proper organization and regular maintenance of your refrigerator can significantly impact its energy efficiency. Follow these tips to make the most of your refrigerator space and minimize energy consumption:',
    h4Title1: '1. Arrange Items Strategically',
    h4Title1Text:
      'Organize your refrigerator in a way that allows for efficient air circulation. Avoid overcrowding, as it restricts airflow and forces the appliance to work harder to maintain the desired temperature. Additionally, group similar items together, which helps reduce cold air loss when the door is opened.',
    h4Title2: '2. Check Door Seals',
    h4Title2Text:
      'Periodically inspect the door seals for any cracks or gaps. Damaged seals can lead to air leakage, resulting in increased energy consumption. If you notice any issues, replace the seals promptly to maintain optimal energy efficiency.',
    h4Title3: '3. Clean the Condenser Coils',
    h4Title3Text:
      'The condenser coils, located at the back or beneath your refrigerator, play a crucial role in heat transfer. Over time, these coils accumulate dust and debris, hindering heat dissipation. Regularly cleaning the condenser coils enhances energy efficiency and prolongs the lifespan of your appliance.',
    h4Title4: '4. Defrost Regularly',
    h4Title4Text:
      'Frost build-up in freezers decreases efficiency and increases energy consumption. Defrost your freezer regularly to prevent excessive ice formation. Manual defrosting is recommended for older models, while newer refrigerators often feature automatic defrosting functions.',
    h3Title4: 'Energy-Saving Features and Upgrades',
    h3Title4Text:
      'If you’re looking to upgrade your refrigerator or invest in energy-saving features, here are some options to consider:',
    h4Title5: '1. Energy Star Certified Models',
    h4Title5Text:
      'When purchasing a new refrigerator, look for models with the Energy Star label. These appliances meet strict energy efficiency guidelines set by the Environmental Protection Agency (EPA) and can help you save up to 15% more energy compared to non-certified models.',
    h4Title6: '2. Smart Refrigerators',
    h4Title6Text:
      'Smart refrigerators offer advanced energy-saving features. They use sensors and algorithms to optimize temperature settings based on usage patterns, minimizing energy wastage. Some models even provide real-time energy consumption data, allowing you to monitor and adjust usage accordingly.',
    h4Title7: '3. Insulation Upgrades',
    h4Title7Text:
      'Older refrigerators may lack sufficient insulation, leading to energy loss. Consider adding extra insulation to your refrigerator to improve its efficiency. This can be achieved by using insulating blankets or sheets specifically designed for refrigerators.',
    h3Title5: 'Conclusion',
    h3Title5Text:
      'By following these expert tips and tricks, you can significantly reduce your refrigerator’s energy consumption. Optimal temperature settings, efficient organization, regular maintenance, and considering energy-saving features and upgrades are all essential aspects of achieving energy efficiency. Implement these strategies to not only save money but also contribute to a sustainable future.',
    h3Title5Text2:
      'Remember, reducing refrigerator energy consumption is just one step towards an eco-friendly lifestyle. By making conscious choices and adopting energy-efficient practices in all areas of our lives, we can make a positive impact on our environment.',
    h3Title6: 'We Can Help!',
    h3Title6Text:
      'To learn more about making your appliances more efficient, or to get some help with tasks like replacing seals and cleaning coils, contact Pro Appliance Express. Our experts are here to make sure you get the most from your appliances while spending less on energy expenses.',
  },
  {
    id: 2,
    imgUrl: '/assets/img/blog-img/blog-1.jpg',
    date: 'January 18, 2025',
    slug: 'second-blog',
    title: 'How to Effectively Unclog a Dishwasher that Isn’t Draining',
    metaDescription: 'Find out why your dishwasher is not draining and how to check the filter, drain hose, and common sources of clogs.',
    h3Title1_text:
      'At our company, we understand the frustration that arises when your dishwasher fails to drain properly. A clogged dishwasher can disrupt your daily routine and leave you with a pile of dirty dishes. In this comprehensive guide, we will provide you with step-by-step instructions on how to unclog your dishwasher effectively. By following these methods, you can restore your dishwasher’s functionality and ensure clean, spotless dishes every time.',
    h3Title2: 'Understanding the Causes of Dishwasher Clogs',
    h3Title2Text:
      'Before we dive into the solutions, it’s crucial to understand the potential causes of dishwasher clogs. By identifying the underlying issue, you can implement the most appropriate solution. Some common causes of clogs include:',
    h3Title2Text1_1:
      '1. Food Debris: Over time, food particles, grease, and soap scum can accumulate in the dishwasher’s drain filter and other components, leading to clogs.',
    h3Title2Text1_2:
      '2. Hard Water Deposits: The minerals present in hard water can build up and obstruct the flow of water through the dishwasher’s drain system.',
    h3Title2Text1_3:
      '3. Blocked or Damaged Drain Hose: A blocked or damaged drain hose can prevent water from flowing out of the dishwasher, causing it to back up and create clogs.',
    h3Title2Text1_4:
      'Faulty Garbage Disposal Connection: If your dishwasher is connected to a garbage disposal unit, a clog in the disposal can impact the dishwasher’s draining capabilities.',
    h3Title3: 'Step-by-Step Guide to Unclog Your Dishwasher',
    h4Title1: 'Step 1: Safety First',
    h4Title1Text1:
      'Before you begin any maintenance on your dishwasher, ensure your safety by following these precautions:',
    h4Title1Text1_1:
      'Turn off the power supply to the dishwasher by switching off the circuit breaker or unplugging it.',
    h4Title1Text1_2:
      'Wear protective gloves to avoid any potential injury from sharp objects or cleaning solutions',
    h4Title2: 'Step 2: Clearing the Drain Filter',
    h4Title2Text:
      'The drain filter is a common location for debris buildup, leading to clogs. Follow these steps to clean the drain filter:',
    h4Title2Text1_1:
      '1. Locate the drain filter at the bottom of the dishwasher.',
    h4Title2Text1_2:
      '2. Remove any visible debris or food particles from the filter manually.',
    h4Title2Text1_3:
      '3. Rinse the filter under running water to eliminate any remaining residue.',
    h4Title3: 'Step 3: Clearing the Drain Hose',
    h4Title3Text:
      'If the clog persists after cleaning the drain filter, it’s time to inspect and clear the drain hose. Here’s what you need to do:',
    h4Title3Text1_1:
      '1. Locate the drain hose, typically connected to the sink or garbage disposal unit.',
    h4Title3Text1_2:
      '2. Disconnect the hose carefully and inspect it for any blockages.',
    h4Title3Text1_3:
      '3. Use a long, flexible brush or a pipe cleaner to remove any debris from the hose.',
    h4Title3Text1_4: '4. Reconnect the drain hose securely.',
    h4Title4: 'Step 4: Addressing Hard Water Deposits',
    h4Title4Text:
      'If hard water deposits are causing your dishwasher to clog, you can use a simple solution of vinegar and water to remove the buildup. Follow these steps:',
    h4Title4Text1_1: '1.Empty your dishwasher completely.',
    h4Title4Text1_2:
      '2. Place a dishwasher-safe container filled with a mixture of equal parts white vinegar and water on the bottom rack.',
    h4Title4Text1_3:
      '3. Run a complete cycle on the hottest setting, allowing the vinegar solution to break down the deposits and unclog the dishwasher.',
    h4Title5: 'Step 5: Checking the Garbage Disposal Connection',
    h4Title5Text:
      'If your dishwasher is connected to a garbage disposal unit, a clog in the disposal can affect the dishwasher’s drainage. Follow these steps to address the issue:',
    h4Title5Text1_1: '1. Turn off the power to the garbage disposal.',
    h4Title5Text1_2:
      '2. Inspect the disposal unit for any visible clogs or blockages.',
    h4Title5Text1_3:
      '3. Clear the disposal by running cold water and turning it on.',
    h4Title5Text1_4:
      '4. Once the disposal is clear, turn on the power and test the dishwasher’s draining capabilities.',
    h3Title5: 'Conclusion',
    h3Title5Text:
      'By following the steps outlined in this guide, you can effectively unclog your dishwasher and restore its optimal performance. Remember to perform regular maintenance, such as cleaning the drain filter and inspecting the drain hose, to prevent future clogs. If you encounter persistent clogging issues or need further assistance, it’s advisable to consult a professional dishwasher repair service. With these proactive measures, you can ensure a smoothly running dishwasher that consistently provides clean and sparkling dishes.',
    h3Title5Text2:
      `Pro Appliance Express offers dishwasher repair in Boston, MA. Fill out our online form for all your appliance repair needs at ${BUSINESS_PHONE}.`,
  },
];

type ServiceSection = {
  title: string;
  introduction?: string;
  items?: string[];
  text?: string;
  features?: { title: string; text: string }[];
  steps?: string[];
  faqs?: { question: string; answer: string }[];
};

type RepairService = {
  id: number;
  slug: string;
  name: string;
  imgUrl: string;
  imageSize?: { width: number; height: number };
  title: string;
  introduction: string;
  sections?: ServiceSection[];
  closing?: string;
};

const repairVisitFaqs = [
  {
    question: 'How soon can you come out?',
    answer: 'We offer same-day and next-day appointments across our service area, and our technicians arrive fully equipped to complete most repairs in a single visit.',
  },
  {
    question: 'Do you warranty your repairs?',
    answer: 'Yes. Every repair we perform is backed by our parts-and-labor warranty, so you can schedule with complete confidence.',
  },
  {
    question: 'Will I know the price before any work begins?',
    answer: 'Always. We diagnose the issue, explain it in plain language, and provide a clear, upfront quote before starting any repair, with no hidden fees.',
  },
];

export const services: RepairService[] = [
  {
    id: 1,
    slug: 'refrigerator',
    name: 'Refrigerator Repair',
    imgUrl: '/assets/img/services/fridge.jpg',
    title:
      'Refrigerator Repair Services in Boston: Your Trusted Appliance Partner',
    introduction:
      'Welcome to our expert refrigerator repair services in Boston! At Pro Appliance Express, we take immense pride in offering top-notch refrigerator repair solutions that prioritize efficiency, quality, and customer satisfaction.\n\nOur team of highly skilled technicians is dedicated to providing you with unparalleled service, ensuring your refrigerator is back to its optimal working condition in no time. Whether you’re dealing with cooling issues, strange noises, or any other refrigerator problem, you can rely on us to exceed your expectations.',
    sections: [
      {
        title: 'Why Choose Us for Refrigerator Repair?',
        features: [
          {
            title: 'Experienced Technicians',
            text: 'Our team consists of experienced technicians who have a deep understanding of various refrigerator makes and models. With years of hands-on experience, we diagnose issues accurately and implement effective solutions.',
          },
          {
            title: 'Prompt Service',
            text: 'We understand the inconvenience a malfunctioning refrigerator can cause. That’s why we offer prompt service to get your appliance up and running as quickly as possible. Our same-day repair option ensures minimal disruption to your daily routine.',
          },
          {
            title: 'Comprehensive Repairs',
            text: 'From compressor problems to thermostat issues, our comprehensive repair services cover a wide range of refrigerator problems. We address both common and complex issues to provide a one-stop solution for all your repair needs.',
          },
          {
            title: 'Genuine Parts',
            text: 'We believe in using only genuine, manufacturer-approved parts for replacements. This ensures the longevity of your refrigerator’s performance and minimizes the likelihood of future breakdowns.',
          },
        ],
      },
      {
        title: 'Our Refrigerator Repair Process',
        steps: [
          'Thorough Diagnosis: Upon arrival, our technician will conduct a thorough assessment of your refrigerator to pinpoint the exact issue. We use advanced diagnostic tools to ensure accuracy.',
          'Transparent Explanation: After identifying the problem, we’ll provide you with a clear and transparent explanation of the issue, along with the necessary steps for repair.',
          'Efficient Repair: With your approval, our technician will begin the repair process. Our goal is to fix the problem efficiently while ensuring high-quality workmanship.',
          'Testing and Verification: Once the repair is complete, we test the refrigerator to verify that the issue has been resolved. Our technicians ensure that all components are functioning correctly.',
        ],
      },
      {
        title: 'DIY Maintenance Tips',
        introduction: 'While our expert technicians are always ready to assist you, here are some maintenance tips to keep your refrigerator in optimal condition:',
        items: [
          'Regular Cleaning: Wipe down shelves, drawers, and the interior with a mild detergent to prevent odors and bacteria buildup.',
          'Proper Ventilation: Ensure there’s enough space around the refrigerator for proper ventilation, which helps maintain consistent cooling.',
          'Temperature Settings: Set the refrigerator and freezer temperatures according to the manufacturer’s recommendations to optimize food preservation.',
        ],
      },
      {
        title: 'Understanding Refrigerator Noises',
        introduction: 'Refrigerators can make various noises, some of which might be normal, while others could indicate underlying issues. Here’s a quick guide to understanding these sounds:',
        steps: [
          'Normal Humming: A gentle hum is usually the sound of the compressor working, which is perfectly normal.',
          'Clicking: Occasional clicking sounds during startup and shutdown are common and typically not a cause for concern.',
          'Loud Noises: Loud banging, rattling, or grinding noises could signal problems with the compressor, motor, or fan. It’s advisable to contact professionals for immediate inspection.',
        ],
      },
    ],
  },
  {
    id: 2,
    slug: 'cooktop',
    name: 'Cooktop Repair',
    imgUrl: '/assets/img/services/kitchen-interior.jpg',
    title: 'Cooktop',
    introduction:
      'At Pro Appliance Express Service, we understand how important your cooktop is to your daily routine. Whether you have a gas, electric or induction cooktop, our experienced technicians can provide regular maintenance or emergency repair to address any issues. From faulty burners to broken controls, we have the expertise to fix your cooktop quickly and efficiently.\n\nWe also offer preventative maintenance to help extend the life of your appliance, and we’ll always provide a transparent and competitive price quote before beginning any repairs. Plus, we’ll share tips on how to use your cooktop efficiently to avoid future problems. Trust us to get your cooktop back in working order so you can get back to cooking up your favorite dishes.',
  },
  {
    id: 3,
    slug: 'oven',
    name: 'Oven Repair',
    imgUrl: '/assets/img/services/oven.jpg',
    title: 'Oven',
    introduction:
      'We understand that a malfunctioning oven can put a damper on your cooking routine. That’s why our expert technicians offer regular maintenance and emergency repairs to address any issue with your oven, from faulty heating elements to broken controls.\n\nWe also provide preventative maintenance to help extend the life of your appliance, and we’ll always offer a fair and transparent price quote before beginning any repairs. Plus, we’ll share tips on how to use your oven efficiently to avoid future problems. Trust us to get your oven back in working order so you can cook up a storm. be facing, and we always strive to provide fast, reliable service.',
  },
  {
    id: 4,
    slug: 'dishwasher',
    name: 'Dishwasher Repair',
    imgUrl: '/assets/img/services/dishwasher.jpg',
    title: 'Dishwasher',
    introduction:
      'At Pro Appliance Express Service, we understand how frustrating it can be to deal with a faulty dishwasher. That’s why our skilled technicians are available for regular maintenance and emergency repairs to get your dishwasher working like new again.\n\nWe provide careful preventative maintenance to help prevent future issues, and we always offer a fair and transparent price quote before beginning any repairs. Plus, we’ll offer tips on how to use your dishwasher efficiently to avoid future problems. Trust us to get your dishes clean and sparkling once again.',
  },
  {
    id: 5,
    slug: 'microwave',
    name: 'Microwave Repair',
    imgUrl: '/assets/img/services/microwave.jpg',
    title: 'Microwave',
    introduction:
      'At Pro Appliance Express Service, we know that a malfunctioning microwave can be a major inconvenience. That’s why our expert technicians offer regular maintenance and emergency repairs to address any issue with your microwave, from faulty heating to electrical problems.\n\nWe’ll also provide preventative maintenance to help extend the life of your appliance, and we’ll always offer a transparent and fair price quote before beginning any repairs. Trust us to get your microwave back in top shape and to provide tips on how to use it efficiently to avoid future problems.',
  },
  {
    id: 6,
    slug: 'stove',
    name: 'Stove Repair',
    imgUrl: '/assets/img/services/stove.jpeg',
    title: 'Stove',
    introduction:
      'At Pro Appliance Express Repair Service, we understand that a malfunctioning stove can be a major inconvenience in your daily routine. That’s why our experienced technicians offer both regular maintenance and emergency repairs to address any issue with your stove, from faulty burners to broken controls. We also provide preventative maintenance to help extend the life of your appliance, and we’ll always offer a transparent and fair price quote before beginning any repairs. Plus, we’ll share tips on how to use your stove efficiently to avoid future problems. Trust us to get your stove back in working order so you can get back to cooking up your favorite meals.',
  },
  {
    id: 7,
    slug: 'washer',
    name: 'Washer Repair',
    imgUrl: '/assets/img/services/laundry.jpg',
    title: 'Washer',
    introduction:
      'At Pro Appliance Express Repair Service, we’re here to tackle any washing machine problem, big or small. Our expert technicians offer both routine maintenance and emergency repairs to get your washer back up and running in no time.\n\nPlus, we’ll share our tips for using your appliance more efficiently to help you avoid future issues. Trust us for reliable service at a fair price.',
  },
  {
    id: 8,
    slug: 'dryer',
    name: 'Dryer Repair',
    imgUrl: '/assets/img/services/dryer.webp',
    imageSize: { width: 768, height: 717 },
    title: 'Dryer Repair',
    introduction:
      'Schedule service for gas and electric dryers with same-day and next-day appointments.',
    sections: [
      {
        title: 'Common Dryer Problems We Fix',
        introduction: 'Our technicians diagnose and repair the full range of dryer faults, including:',
        items: [
          'A dryer that runs but will not heat',
          'Clothes taking multiple cycles to dry',
          'A drum that will not tumble or turn',
          'A dryer that will not start or shuts off mid-cycle',
          'Loud thumping, squealing, or grinding noises',
          'A dryer overheating or shutting off on thermal limit',
          'Faulty thermostats, heating elements, and igniters',
        ],
        text: 'We carry common dryer parts so most repairs are completed in a single visit.',
      },
      {
        title: 'Signs Your Dryer Needs Repair',
        text: 'Damp clothes after a full cycle, a hot exterior, burning smells, or new noises are all early warning signs. Because lint buildup and overheating are fire hazards, these should be addressed promptly.',
      },
      {
        title: 'Dryer Maintenance Tips',
        text: 'To keep your dryer safe and efficient, clean the lint screen after every load, have the vent duct cleared regularly, make sure the dryer is level, and avoid overloading. Clearing the vent is the single most important step for both performance and fire safety.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Dryer Repair',
        items: [
          'Technicians experienced with electric and gas dryers across all major brands',
          'Same-day and next-day appointments',
          'Quality parts and transparent, upfront pricing',
          'Every repair backed by our parts-and-labor warranty',
        ],
      },
      {
        title: 'Dryer Repair FAQs',
        faqs: [
          {
            question: 'Why is my dryer taking so long to dry?',
            answer: 'The most common cause is a clogged vent or lint buildup restricting airflow, followed by a failing heating element or thermostat. We check airflow and components and restore normal dry times.',
          },
          {
            question: 'Is a dryer that gets very hot dangerous?',
            answer: 'Yes, overheating can be a fire risk. Stop using it and call us promptly so we can inspect the thermostat, element, and venting.',
          },
          {
            question: 'How soon can you come out?',
            answer: 'We offer same-day and next-day appointments across our service area, and our technicians arrive fully equipped to complete most repairs in a single visit.',
          },
          {
            question: 'Do you warranty your repairs?',
            answer: 'Yes. Every repair we perform is backed by our parts-and-labor warranty, so you can schedule with complete confidence.',
          },
          {
            question: 'Will I know the price before any work begins?',
            answer: 'Always. We diagnose the issue, explain it in plain language, and provide a clear, upfront quote before starting any repair, with no hidden fees.',
          },
        ],
      },
    ],
    closing: 'Get laundry day back on track. Call Pro Appliance Express today to schedule same-day dryer repair near you.',
  },
  {
    id: 9,
    slug: 'ice-machine',
    name: 'Ice Machine Repair',
    imgUrl: '/assets/img/services/ice_machine.webp',
    imageSize: { width: 765, height: 765 },
    title: 'Ice Machine Repair',
    introduction:
      'Whether it lives in your outdoor kitchen, basement bar, or under the counter, a home ice machine is a luxury you notice the moment it stops working.\n\nAt Pro Appliance Express, our certified technicians specialize in residential ice machine repair, restoring clean, steady ice production with same-day service, quality parts, and honest, upfront pricing.',
    sections: [
      {
        title: 'Common Ice Machine Problems We Fix',
        introduction: 'Our technicians diagnose and repair the issues that most often interrupt ice production, including:',
        items: [
          'A machine that has stopped making ice entirely',
          'Low ice output or cycles that take far too long',
          'Cloudy, soft, or undersized cubes',
          'Ice not releasing or harvesting from the evaporator',
          'Scale and mineral buildup reducing performance',
          'Water not filling, overflowing, or leaking onto the floor',
          'Noisy operation or a short-cycling compressor',
        ],
        text: 'We carry common ice machine parts so most repairs are completed in a single visit.',
      },
      {
        title: 'Signs Your Ice Machine Needs Repair',
        text: 'Smaller or cloudy cubes, slower production, water around the base, or a cleaning light that will not clear are all early indicators. Addressing them promptly keeps your ice clean and your machine from a complete stoppage.',
      },
      {
        title: 'Ice Machine Maintenance Tips',
        text: 'To keep your ice machine producing clean ice, descale and sanitize it on the recommended schedule, replace the water filter regularly, and keep the condenser and vents clean for proper airflow. Routine cleaning is the single best way to prevent ice-production problems.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Ice Machine Repair',
        items: [
          'Technicians experienced with residential and outdoor ice machines',
          'Same-day and next-day appointments',
          'Quality parts and transparent, upfront pricing',
          'Every repair backed by our parts-and-labor warranty',
        ],
      },
      {
        title: 'Ice Machine Repair FAQs',
        faqs: [
          {
            question: 'Why is my ice cloudy or shrinking?',
            answer: 'Cloudy or small cubes usually point to scale buildup or a water-filter or water-flow issue. A cleaning and inspection typically restores clear, full-size ice.',
          },
          {
            question: 'How often should an ice machine be cleaned?',
            answer: 'Most home machines should be descaled and sanitized at least twice a year, more often with hard water. We can handle that service for you.',
          },
          {
            question: 'How soon can you come out?',
            answer: 'We offer same-day and next-day appointments across our service area, and our technicians arrive fully equipped to complete most repairs in a single visit.',
          },
          {
            question: 'Do you warranty your repairs?',
            answer: 'Yes. Every repair we perform is backed by our parts-and-labor warranty, so you can schedule with complete confidence.',
          },
          {
            question: 'Will I know the price before any work begins?',
            answer: 'Always. We diagnose the issue, explain it in plain language, and provide a clear, upfront quote before starting any repair, with no hidden fees.',
          },
        ],
      },
    ],
    closing: 'Keep the ice flowing all year. Call Pro Appliance Express today to schedule same-day ice machine repair near you.',
  },
  {
    id: 10,
    slug: 'range',
    name: 'Range Repair',
    imgUrl: '/assets/img/services/range.webp',
    imageSize: { width: 765, height: 765 },
    title: 'Range Repair',
    introduction:
      'Your range is the centerpiece of the kitchen, combining cooktop and oven into one hard-working appliance, so a fault on either disrupts every meal.\n\nAt Pro Appliance Express, our certified technicians specialize in residential range repair for gas, electric, and dual-fuel models, with same-day service, quality parts, and honest, upfront pricing.',
    sections: [
      {
        title: 'Common Range Problems We Fix',
        introduction: 'Our technicians diagnose and repair issues across the cooktop and oven, including:',
        items: [
          'Surface burners that will not ignite or click continuously',
          'An electric coil or radiant element that will not heat',
          'An oven that will not reach or hold its set temperature',
          'Uneven baking and inaccurate temperatures',
          'A gas igniter that glows but will not light',
          'A self-clean cycle that fails or locks the door',
          'Faulty knobs, controls, and safety valves',
        ],
        text: 'We carry common range parts so most repairs are completed in a single visit.',
      },
      {
        title: 'Signs Your Range Needs Repair',
        text: 'Burners slow to light, an oven that will not preheat, a gas odor, or uneven cooking results are all early warning signs. Prompt service keeps your kitchen running and your range safe to use.',
      },
      {
        title: 'Range Maintenance Tips',
        text: 'To keep your range performing, keep burner caps and igniters clean and dry, wipe up oven spills promptly, avoid overusing the self-clean cycle, and check that knobs and controls respond correctly. Regular cleaning prevents many ignition problems.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Range Repair',
        items: [
          'Technicians experienced with gas, electric, and dual-fuel ranges',
          'Same-day and next-day appointments',
          'Quality parts and transparent, upfront pricing',
          'Every repair backed by our parts-and-labor warranty',
        ],
      },
      {
        title: 'Range Repair FAQs',
        faqs: [
          {
            question: 'My range burner clicks but will not light. Why?',
            answer: 'Continuous clicking is usually a wet or fouled igniter or a worn spark electrode. Cleaning or replacing the part typically solves it.',
          },
          {
            question: 'Can you repair both the cooktop and oven of my range?',
            answer: 'Yes. We service the entire range, so cooktop and oven faults can often be fixed in one visit.',
          },
          {
            question: 'How soon can you come out?',
            answer: 'We offer same-day and next-day appointments across our service area, and our technicians arrive fully equipped to complete most repairs in a single visit.',
          },
          {
            question: 'Do you warranty your repairs?',
            answer: 'Yes. Every repair we perform is backed by our parts-and-labor warranty, so you can schedule with complete confidence.',
          },
          {
            question: 'Will I know the price before any work begins?',
            answer: 'Always. We diagnose the issue, explain it in plain language, and provide a clear, upfront quote before starting any repair, with no hidden fees.',
          },
        ],
      },
    ],
    closing: 'Get every burner and the oven working again. Call Pro Appliance Express today to schedule same-day range repair near you.',
  },
  {
    id: 11,
    slug: 'wine-cooler',
    name: 'Wine Cooler Repair',
    imgUrl: '/assets/img/services/wine_cooler.webp',
    imageSize: { width: 765, height: 717 },
    title: 'Wine Cooler Repair',
    introduction:
      'A wine cooler protects a valuable collection by holding precise temperature and humidity, so even a small fault can put your bottles at risk.\n\nAt Pro Appliance Express, our certified technicians specialize in residential wine cooler repair, restoring stable storage conditions with same-day service, quality parts, and honest, upfront pricing.',
    sections: [
      {
        title: 'Common Wine Cooler Problems We Fix',
        introduction: 'Our technicians diagnose and repair the issues that threaten your collection, including:',
        items: [
          'A cooler not cooling or running warmer than its set temperature',
          'Temperature swings that stress your wine',
          'One zone of a dual-zone unit not working',
          'Excessive vibration that disturbs sediment',
          'A compressor or thermoelectric system that has failed',
          'Door seal and hinge problems that let warm air in',
          'Condensation, frost, or unusual noise',
        ],
        text: 'We carry common wine cooler parts so most repairs are completed in a single visit.',
      },
      {
        title: 'Signs Your Wine Cooler Needs Repair',
        text: 'Bottles that feel warmer than they should, a display that will not hold its setting, heavy vibration, or condensation inside the cabinet are all early indicators. Prompt service protects your investment in your collection.',
      },
      {
        title: 'Wine Cooler Maintenance Tips',
        text: 'To keep your wine cooler performing, clean the condenser and vents, keep it out of direct sunlight and away from heat sources, check the door seal for a tight fit, and avoid overloading so air can circulate. These steps help maintain stable temperatures.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Wine Cooler Repair',
        items: [
          'Technicians experienced with compressor and thermoelectric wine coolers',
          'Same-day and next-day appointments',
          'Quality parts and transparent, upfront pricing',
          'Every repair backed by our parts-and-labor warranty',
        ],
      },
      {
        title: 'Wine Cooler Repair FAQs',
        faqs: [
          {
            question: 'Why is my wine cooler not getting cold?',
            answer: 'Common causes include a dirty condenser, a failed fan, a thermostat fault, or a failing compressor or thermoelectric module, all of which we diagnose and repair.',
          },
          {
            question: 'Is a wine cooler worth repairing?',
            answer: 'Usually yes, especially for built-in or dual-zone units. We give you an upfront quote so you can decide with confidence.',
          },
          {
            question: 'How soon can you come out?',
            answer: 'We offer same-day and next-day appointments across our service area, and our technicians arrive fully equipped to complete most repairs in a single visit.',
          },
          {
            question: 'Do you warranty your repairs?',
            answer: 'Yes. Every repair we perform is backed by our parts-and-labor warranty, so you can schedule with complete confidence.',
          },
          {
            question: 'Will I know the price before any work begins?',
            answer: 'Always. We diagnose the issue, explain it in plain language, and provide a clear, upfront quote before starting any repair, with no hidden fees.',
          },
        ],
      },
    ],
    closing: 'Protect your collection from temperature swings. Call Pro Appliance Express today to schedule same-day wine cooler repair near you.',
  },
  {
    id: 12,
    slug: 'freezer',
    name: 'Freezer Repair',
    imgUrl: '/assets/img/services/freezer.webp',
    imageSize: { width: 765, height: 765 },
    title: 'Freezer Repair',
    introduction:
      'A commercial freezer protects thousands of dollars of frozen inventory, and a failure can mean major loss and a health-code violation.\n\nAt Pro Appliance Express, our certified technicians specialize in commercial freezer repair, restoring safe freezing temperatures fast with same-day service, quality parts, and upfront pricing.',
    sections: [
      {
        title: 'Common Commercial Freezer Problems We Fix',
        introduction: 'Our technicians diagnose and repair the full range of commercial freezer faults, including:',
        items: [
          'A freezer not maintaining safe frozen temperatures',
          'Heavy frost or ice buildup from a defrost-system failure',
          'Compressor and condenser-fan problems',
          'Walk-in and reach-in temperature swings',
          'Door gaskets and closers that no longer seal',
          'Drain-line clogs and ice on the floor',
          'Thermostat, sensor, and control faults',
        ],
        text: 'We carry common commercial freezer parts so most repairs are completed in a single visit.',
      },
      {
        title: 'Signs Your Commercial Freezer Needs Repair',
        text: 'Product starting to soften, frost building rapidly, a compressor that never cycles off, or ice forming around the door all point to a developing fault. Fast service protects your inventory and keeps you compliant.',
      },
      {
        title: 'Commercial Freezer Maintenance Tips',
        text: 'To keep your freezer reliable, clean the condenser coils regularly, inspect and replace worn door gaskets, keep drain lines and defrost systems clear, and monitor temperatures daily. Frequent coil cleaning is essential in a grease-heavy kitchen environment.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Commercial Freezer Repair',
        items: [
          'Technicians experienced with reach-in and walk-in freezers',
          'Same-day and next-day appointments to limit downtime',
          'Quality parts and transparent, upfront pricing',
          'Every repair backed by our parts-and-labor warranty',
        ],
      },
      {
        title: 'Commercial Freezer Repair FAQs',
        faqs: [
          {
            question: 'How quickly can you respond to a walk-in freezer failure?',
            answer: 'We prioritize same-day and next-day commercial service to protect your frozen inventory and keep you operating.',
          },
          {
            question: 'Why is my commercial freezer frosting over?',
            answer: 'Excess frost usually means a defrost-system fault or a worn door gasket. We pinpoint the cause and repair it so frost does not return.',
          },
          {
            question: 'How soon can you come out?',
            answer: 'We offer same-day and next-day appointments across our service area, and our technicians arrive fully equipped to complete most repairs in a single visit.',
          },
          {
            question: 'Do you warranty your repairs?',
            answer: 'Yes. Every repair we perform is backed by our parts-and-labor warranty, so you can schedule with complete confidence.',
          },
          {
            question: 'Will I know the price before any work begins?',
            answer: 'Always. We diagnose the issue, explain it in plain language, and provide a clear, upfront quote before starting any repair, with no hidden fees.',
          },
        ],
      },
    ],
    closing: 'Protect your frozen inventory. Call Pro Appliance Express today to schedule same-day commercial freezer repair near you.',
  },
  {
    id: 13,
    slug: 'garbage-disposal',
    name: 'Garbage Disposal Repair',
    imgUrl: '/assets/img/services/garbage_disposal.webp',
    imageSize: { width: 765, height: 717 },
    title: 'Garbage Disposal Repair',
    introduction:
      'A garbage disposal makes kitchen cleanup easy, until it jams, leaks, or stops working and leaves you with a sink full of water.\n\nAt Pro Appliance Express, our certified technicians specialize in residential garbage disposal repair, with same-day service, quality parts, and honest, upfront pricing.',
    sections: [
      {
        title: 'Common Garbage Disposal Problems We Fix',
        introduction: 'Our technicians diagnose and repair the full range of disposal faults, including:',
        items: [
          'A disposal that hums but will not spin, usually a jam',
          'A disposal that will not turn on at all',
          'Water leaking from the unit or its connections',
          'Slow draining or frequent clogs',
          'Loud grinding, rattling, or metallic noise',
          'A unit that trips its reset button repeatedly',
          'Worn impellers and seized motors',
        ],
        text: 'We carry common disposal parts so most repairs are completed in a single visit.',
      },
      {
        title: 'Signs Your Garbage Disposal Needs Repair',
        text: 'A persistent hum, water pooling under the sink, frequent clogs, or a unit that keeps tripping its reset are all early indicators. Addressing leaks quickly also protects the cabinet beneath your sink.',
      },
      {
        title: 'Garbage Disposal Maintenance Tips',
        text: 'To keep your disposal healthy, always run cold water while grinding, avoid fibrous foods, grease, and hard items like bones, grind citrus peels to freshen it, and never put your hand inside the unit. These habits prevent most jams and clogs.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Garbage Disposal Repair',
        items: [
          'Technicians experienced with all major garbage disposal brands',
          'Same-day and next-day appointments',
          'Quality parts and transparent, upfront pricing',
          'Every repair backed by our parts-and-labor warranty',
        ],
      },
      {
        title: 'Garbage Disposal Repair FAQs',
        faqs: [
          {
            question: 'My disposal just hums. What’s wrong?',
            answer: 'A hum without spinning almost always means a jam or a seized motor. We safely clear the obstruction or replace the unit if the motor has failed.',
          },
          {
            question: 'Should I repair or replace my disposal?',
            answer: 'It depends on the age and fault. We give you an honest, upfront assessment so you can choose the most cost-effective option.',
          },
          {
            question: 'How soon can you come out?',
            answer: 'We offer same-day and next-day appointments across our service area, and our technicians arrive fully equipped to complete most repairs in a single visit.',
          },
          {
            question: 'Do you warranty your repairs?',
            answer: 'Yes. Every repair we perform is backed by our parts-and-labor warranty, so you can schedule with complete confidence.',
          },
          {
            question: 'Will I know the price before any work begins?',
            answer: 'Always. We diagnose the issue, explain it in plain language, and provide a clear, upfront quote before starting any repair, with no hidden fees.',
          },
        ],
      },
    ],
    closing: 'Get your sink draining freely again. Call Pro Appliance Express today to schedule same-day garbage disposal repair near you.',
  },
  {
    id: 14,
    slug: 'vent-hood',
    name: 'Vent Hood Repair',
    imgUrl: '/assets/img/services/vent_hood.webp',
    imageSize: { width: 765, height: 765 },
    title: 'Vent Hood Repair',
    introduction:
      'A working range hood keeps your kitchen free of smoke, grease, and odors, so a failed fan or light is more than an inconvenience.\n\nAt Pro Appliance Express, our certified technicians specialize in residential vent hood repair, restoring proper ventilation with same-day service, quality parts, and honest, upfront pricing.',
    sections: [
      {
        title: 'Common Vent Hood Problems We Fix',
        introduction: 'Our technicians diagnose and repair the full range of range-hood faults, including:',
        items: [
          'A fan or blower that will not turn on',
          'Weak suction that leaves smoke and odors behind',
          'Hood lights that will not work',
          'Loud rattling, humming, or vibrating noise',
          'Unresponsive buttons or touch controls',
          'A motor that runs hot or cuts out',
          'Faulty wiring, switches, and control boards',
        ],
        text: 'We carry common vent hood parts so most repairs are completed in a single visit.',
      },
      {
        title: 'Signs Your Vent Hood Needs Repair',
        text: 'Lingering smoke or cooking smells, a fan that struggles or buzzes, lights that flicker, or controls that do not respond are all early indicators. Prompt service keeps your kitchen air clean and your hood quiet.',
      },
      {
        title: 'Vent Hood Maintenance Tips',
        text: 'To keep your vent hood working, clean or replace the grease filters regularly, wipe down the blower and housing to prevent grease buildup, and have the duct cleared periodically. Clean filters are essential to strong suction and quiet operation.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Vent Hood Repair',
        items: [
          'Technicians experienced with ducted and ductless range hoods',
          'Same-day and next-day appointments',
          'Quality parts and transparent, upfront pricing',
          'Every repair backed by our parts-and-labor warranty',
        ],
      },
      {
        title: 'Vent Hood Repair FAQs',
        faqs: [
          {
            question: 'Why is my range hood not pulling smoke out?',
            answer: 'Weak suction usually comes from clogged grease filters, a failing blower motor, or a blocked duct. We clean, test, and repair so it ventilates properly again.',
          },
          {
            question: 'Can you fix just the hood lights?',
            answer: 'Yes. We repair hood lighting, switches, and wiring as well as the fan and motor.',
          },
          ...repairVisitFaqs,
        ],
      },
    ],
    closing: 'Clear the air in your kitchen again. Call Pro Appliance Express today to schedule same-day vent hood repair near you.',
  },
  {
    id: 15,
    slug: 'kitchen-exhaust-fan',
    name: 'Kitchen Exhaust Fan Repair',
    imgUrl: '/assets/img/services/kitchen exhaust fan.webp',
    imageSize: { width: 500, height: 359 },
    title: 'Kitchen Exhaust Fan Repair',
    introduction:
      'A kitchen exhaust fan draws cooking smoke, steam, and odors out of the room. When a wall- or ceiling-mounted fan gets noisy or stops moving air, those smells and moisture can linger.\n\nPro Appliance Express diagnoses and repairs residential kitchen exhaust fans, with same-day and next-day appointments and an upfront quote before work begins.',
    sections: [
      {
        title: 'Common Kitchen Exhaust Fan Problems We Fix',
        introduction: 'We check the fan, its controls, and the airflow path to find the cause.',
        items: [
          'A fan that will not start or shuts off on its own',
          'A motor that hums while the fan blades stay still',
          'Weak airflow that leaves steam or cooking odors in the room',
          'Rattling or scraping from a loose grille or worn fan assembly',
          'A fan that works only intermittently or at certain speeds',
          'A stuck damper or an obstructed exhaust path',
          'Faulty wall switches, controls, or motor connections',
        ],
      },
      {
        title: 'Signs Your Kitchen Exhaust Fan Needs Repair',
        text: 'If steam lingers longer than it used to, the fan takes longer to start, or the grille vibrates while the motor is running, the fan may need service. A sudden change in sound or airflow is worth checking even if the fan still turns on.',
      },
      {
        title: 'Kitchen Exhaust Fan Maintenance Tips',
        text: 'Turn the fan off before wiping the accessible grille, and clean removable filters as directed in the owner’s manual. Keep the grille clear of obstructions. If airflow stays weak after cleaning, have the fan and exhaust path inspected.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Kitchen Exhaust Fan Repair',
        items: [
          'Troubleshooting for wall- and ceiling-mounted kitchen exhaust fans',
          'Same-day and next-day appointments',
          'Upfront quotes for the repair and any parts needed',
          'Parts-and-labor warranty on repairs',
        ],
      },
      {
        title: 'Kitchen Exhaust Fan Repair FAQs',
        faqs: [
          {
            question: 'Why does my kitchen exhaust fan run but barely move air?',
            answer: 'A dirty grille, a stuck damper, a duct obstruction, or a weakening motor can reduce airflow. We inspect the fan and the exhaust path to find the cause.',
          },
          {
            question: 'Can you fix a kitchen exhaust fan that rattles?',
            answer: 'Yes. We check the grille, mounting, and fan assembly for looseness or wear, then explain whether the affected part can be repaired or needs replacement.',
          },
          ...repairVisitFaqs,
        ],
      },
    ],
    closing: 'Get your kitchen ventilation working again. Call Pro Appliance Express to schedule kitchen exhaust fan repair.',
  },
  {
    id: 16,
    slug: 'range-hood-fan',
    name: 'Range Hood Fan Repair',
    imgUrl: '/assets/img/services/range hood fan.webp',
    imageSize: { width: 1200, height: 675 },
    title: 'Range Hood Fan Repair',
    introduction:
      'Your range hood depends on its blower to capture smoke and grease directly above the cooktop. A fan can lose suction, get noisy, or fail on certain speeds while the hood lights still work.\n\nPro Appliance Express services range hood fan motors, blower wheels, and speed controls on ducted and recirculating hoods.',
    sections: [
      {
        title: 'Common Range Hood Fan Problems We Fix',
        introduction: 'We diagnose faults in the blower assembly, fan controls, and airflow path.',
        items: [
          'A blower that will not start even though the hood lights work',
          'A fan that runs on only one speed',
          'Poor suction over the cooktop',
          'Squealing, rattling, or vibration from the blower assembly',
          'A loose, damaged, or obstructed blower wheel',
          'A blower motor that cuts out during cooking',
          'Faulty fan switches, speed controls, or control boards',
        ],
      },
      {
        title: 'Signs Your Range Hood Fan Needs Repair',
        text: 'Watch for smoke escaping around the hood, a fan that takes longer to start, or a new vibration when you turn the speed up. If the sound stays the same when you change fan speeds, the motor or speed control may need attention.',
      },
      {
        title: 'Range Hood Fan Maintenance Tips',
        text: 'Clean reusable grease filters and replace recirculating charcoal filters according to your hood’s manual. Wipe accessible surfaces with the hood switched off, and have unusual blower noise or recurring weak suction checked before it worsens.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Range Hood Fan Repair',
        items: [
          'Blower and fan-control diagnosis for ducted and recirculating hoods',
          'Same-day and next-day appointments',
          'Upfront pricing before repair work begins',
          'Parts-and-labor warranty on repairs',
        ],
      },
      {
        title: 'Range Hood Fan Repair FAQs',
        faqs: [
          {
            question: 'Why do the hood lights work when the fan won’t start?',
            answer: 'The fan and lights can use separate controls. A working light does not rule out a failed fan switch, blower motor, or control circuit. We test the fan components to isolate the problem.',
          },
          {
            question: 'Can you replace the blower without replacing the whole hood?',
            answer: 'Often, yes. If a compatible part is available and the rest of the hood is in good condition, replacing the blower assembly may be an option. We’ll confirm after checking the model and diagnosing the fault.',
          },
          ...repairVisitFaqs,
        ],
      },
    ],
    closing: 'Get the airflow back above your cooktop. Call Pro Appliance Express to schedule range hood fan repair.',
  },
  {
    id: 17,
    slug: 'downdraft',
    name: 'Downdraft Repair',
    imgUrl: '/assets/img/services/downdraft.webp',
    imageSize: { width: 1920, height: 1080 },
    title: 'Downdraft Repair',
    introduction:
      'A downdraft ventilation system pulls cooking fumes through an intake at or beside the cooktop. When a pop-up intake gets stuck or the blower loses suction, steam and odors can spread through the kitchen.\n\nPro Appliance Express diagnoses downdraft airflow, lift, and control problems on pop-up and built-in units.',
    sections: [
      {
        title: 'Common Downdraft Problems We Fix',
        introduction: 'We inspect the intake, blower, controls, and lift mechanism where fitted.',
        items: [
          'A pop-up intake that will not rise or retract',
          'A vent that stops halfway or sits unevenly',
          'A downdraft that raises normally but has no suction',
          'Weak airflow even on the highest fan setting',
          'Grinding or clicking from the lift mechanism',
          'A blower that vibrates or shuts off unexpectedly',
          'Faulty lift switches, position sensors, or controls',
        ],
      },
      {
        title: 'Signs Your Downdraft Needs Repair',
        text: 'Slow or uneven lift movement, repeated clicking, or cooking steam passing over the intake can point to a developing fault. If the vent sticks, switch it off and arrange service. Forcing a pop-up intake can damage its lift mechanism.',
      },
      {
        title: 'Downdraft Maintenance Tips',
        text: 'With the unit off, clean accessible filters and wipe the intake as directed by the manufacturer. Keep cookware and utensils clear of the lift path on pop-up models, and have the system checked if grease buildup or weak airflow persists.',
      },
      {
        title: 'Why Choose Pro Appliance Express for Downdraft Repair',
        items: [
          'Troubleshooting for pop-up and built-in downdraft systems',
          'Same-day and next-day appointments',
          'Upfront quotes for lift, blower, and control repairs',
          'Parts-and-labor warranty on repairs',
        ],
      },
      {
        title: 'Downdraft Repair FAQs',
        faqs: [
          {
            question: 'Why won’t my pop-up downdraft come up?',
            answer: 'An obstruction, a faulty switch or position sensor, or a problem with the lift motor can stop the intake from rising. We inspect the lift path and test the components before recommending a repair.',
          },
          {
            question: 'Why does the vent rise but still have weak suction?',
            answer: 'The lift and blower handle different jobs. A dirty filter, an airflow restriction, or a worn blower can reduce suction even when the intake rises normally.',
          },
          ...repairVisitFaqs,
        ],
      },
    ],
    closing: 'Restore ventilation at your cooktop. Call Pro Appliance Express to schedule downdraft repair.',
  },
];
