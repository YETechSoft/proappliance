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
      'Pro Appliance Express offers dishwasher repair in Boston MS. Fill out our online form for all your appliance repair needs at +1 (945) 333-5363.',
  },
];

export const services = [
  {
    id: 1,
    slug: 'refrigerator',
    name: 'Refrigerator Repair',
    imgUrl: '/assets/img/services/fridge.jpg',
    tag: 'Our Services',
    title:
      'Refrigerator Repair Services in Boston: Your Trusted Appliance Partner',
    text_1:
      'Welcome to our expert refrigerator repair services in Houston! At Pro Appliance Express, we take immense pride in offering top-notch refrigerator repair solutions that prioritize efficiency, quality, and customer satisfaction. Our team of highly skilled technicians is dedicated to providing you with unparalleled service, ensuring your refrigerator is back to its optimal working condition in no time. Whether you’re dealing with cooling issues, strange noises, or any other refrigerator problem, you can rely on us to exceed your expectations.',
    isContent: true,
    subhead_1: 'Why Choose Us for Refrigerator Repair?',
    subtitle_2: '1. Experienced Technicians',
    subtext_2:
      'Our team consists of experienced technicians who have a deep understanding of various refrigerator makes and models. With years of hands-on experience, we diagnose issues accurately and implement effective solutions.',
    subtitle_3: '2. Prompt Service',
    subtext_3:
      'We understand the inconvenience a malfunctioning refrigerator can cause. That’s why we offer prompt service to get your appliance up and running as quickly as possible. Our same-day repair option ensures minimal disruption to your daily routine.',
    subtitle_4: '3. Comprehensive Repairs',
    subtext_4:
      'From compressor problems to thermostat issues, our comprehensive repair services cover a wide range of refrigerator problems. We address both common and complex issues to provide a one-stop solution for all your repair needs.',
    subtitle_5: '4. Genuine Parts',
    subtext_5:
      'We believe in using only genuine, manufacturer-approved parts for replacements. This ensures the longevity of your refrigerator’s performance and minimizes the likelihood of future breakdowns.',
    subhead_2: 'Our Refrigerator Repair Process',
    subtext_6:
      '1. Thorough Diagnosis Upon arrival, our technician will conduct a thorough assessment of your refrigerator to pinpoint the exact issue. We use advanced diagnostic tools to ensure accuracy.',
    subtext_7:
      '2. Transparent Explanation After identifying the problem, we’ll provide you with a clear and transparent explanation of the issue, along with the necessary steps for repair',
    subtext_8:
      '3. Efficient Repair With your approval, our technician will begin the repair process. Our goal is to fix the problem efficiently while ensuring high-quality workmanship.',
    subtext_9:
      '4. Testing and Verification Once the repair is complete, we test the refrigerator to verify that the issue has been resolved. Our technicians ensure that all components are functioning correctly.',
    subhead_3: 'DIY Maintenance Tips',
    subtext_10:
      'While our expert technicians are always ready to assist you, here are some maintenance tips to keep your refrigerator in optimal condition:',
    sublist_1:
      'Regular Cleaning: Wipe down shelves, drawers, and the interior with a mild detergent to prevent odors and bacteria buildup.',
    sublist_2:
      'Proper Ventilation: Ensure there’s enough space around the refrigerator for proper ventilation, which helps maintain consistent cooling.',
    sublist_3:
      'Temperature Settings: Set the refrigerator and freezer temperatures according to the manufacturer’s recommendations to optimize food preservation.',
    subhead_4: 'Understanding Refrigerator Noises',
    subtext_11:
      'Refrigerators can make various noises, some of which might be normal, while others could indicate underlying issues. Here’s a quick guide to understanding these sounds:',
    sublist_4:
      '1. Normal Humming: A gentle hum is usually the sound of the compressor working, which is perfectly normal.',
    sublist_5:
      '2. Clicking: Occasional clicking sounds during startup and shutdown are common and typically not a cause for concern.',
    sublist_6:
      '3. Loud Noises: Loud banging, rattling, or grinding noises could signal problems with the compressor, motor, or fan. It’s advisable to contact professionals for immediate inspection.',
  },
  {
    id: 2,
    slug: 'cooktop',
    name: 'Cooktop Repair',
    imgUrl: '/assets/img/services/kitchen-interior.jpg',
    tag: 'Our Services',
    title: 'Cooktop',
    text_1:
      'At Pro Appliance Express Service, we understand how important your cooktop is to your daily routine. Whether you have a gas, electric or induction cooktop, our experienced technicians can provide regular maintenance or emergency repair to address any issues. From faulty burners to broken controls, we have the expertise to fix your cooktop quickly and efficiently. We also offer preventative maintenance to help extend the life of your appliance, and we’ll always provide a transparent and competitive price quote before beginning any repairs. Plus, we’ll share tips on how to use your cooktop efficiently to avoid future problems. Trust us to get your cooktop back in working order so you can get back to cooking up your favorite dishes.',
  },
  {
    id: 3,
    slug: 'oven',
    name: 'Oven Repair',
    imgUrl: '/assets/img/services/oven.jpg',
    tag: 'Our Services',
    title: 'Oven',
    text_1:
      'We understand that a malfunctioning oven can put a damper on your cooking routine. That’s why our expert technicians offer regular maintenance and emergency repairs to address any issue with your oven, from faulty heating elements to broken controls. We also provide preventative maintenance to help extend the life of your appliance, and we’ll always offer a fair and transparent price quote before beginning any repairs. Plus, we’ll share tips on how to use your oven efficiently to avoid future problems. Trust us to get your oven back in working order so you can cook up a storm. be facing, and we always strive to provide fast, reliable service.',
  },
  {
    id: 4,
    slug: 'dishwasher',
    name: 'Dishwasher Repair',
    imgUrl: '/assets/img/services/dishwasher.jpg',
    tag: 'Our Services',
    title: 'Dishwasher',
    text_1:
      'At Pro Appliance Express Service, we understand how frustrating it can be to deal with a faulty dishwasher. That’s why our skilled technicians are available for regular maintenance and emergency repairs to get your dishwasher working like new again. We provide careful preventative maintenance to help prevent future issues, and we always offer a fair and transparent price quote before beginning any repairs. Plus, we’ll offer tips on how to use your dishwasher efficiently to avoid future problems. Trust us to get your dishes clean and sparkling once again.',
  },
  {
    id: 5,
    slug: 'microwave',
    name: 'Microwave Repair',
    imgUrl: '/assets/img/services/microwave.jpg',
    tag: 'Our Services',
    title: 'Microwave',
    text_1:
      'At Pro Appliance Express Service, we know that a malfunctioning microwave can be a major inconvenience. That’s why our expert technicians offer regular maintenance and emergency repairs to address any issue with your microwave, from faulty heating to electrical problems. We’ll also provide preventative maintenance to help extend the life of your appliance, and we’ll always offer a transparent and fair price quote before beginning any repairs. Trust us to get your microwave back in top shape and to provide tips on how to use it efficiently to avoid future problems.',
  },
  {
    id: 6,
    slug: 'stove',
    name: 'Stove Repair',
    imgUrl: '/assets/img/services/stove.jpg',
    tag: 'Our Services',
    title: 'Stove',
    text_1:
      'At Pro Appliance Express Repair Service, we understand that a malfunctioning stove can be a major inconvenience in your daily routine. That’s why our experienced technicians offer both regular maintenance and emergency repairs to address any issue with your stove, from faulty burners to broken controls. We also provide preventative maintenance to help extend the life of your appliance, and we’ll always offer a transparent and fair price quote before beginning any repairs. Plus, we’ll share tips on how to use your stove efficiently to avoid future problems. Trust us to get your stove back in working order so you can get back to cooking up your favorite meals.',
  },
  {
    id: 7,
    slug: 'washer',
    name: 'Washer Repair',
    imgUrl: '/assets/img/services/laundry.jpg',
    tag: 'Our Services',
    title: 'Washer',
    text_1:
      'At Pro Appliance Express Repair Service, we’re here to tackle any washing machine problem, big or small. Our expert technicians offer both routine maintenance and emergency repairs to get your washer back up and running in no time. Plus, we’ll share our tips for using your appliance more efficiently to help you avoid future issues. Trust us for reliable service at a fair price.',
  },
];
