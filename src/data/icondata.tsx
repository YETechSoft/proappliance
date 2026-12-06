import ApplianceService from '@/component/Svg/ApplianceService';
import Cooktop from '@/component/Svg/Cooktop';
import Dishwasher from '@/component/Svg/Dishwasher';
import Dryer from '@/component/Svg/Dryer';
import Microvawe from '@/component/Svg/Microvawe';
import Oven from '@/component/Svg/Oven';
import Refrigerator from '@/component/Svg/Refrigerator';
import Stove from '@/component/Svg/Stove';
import Washer from '@/component/Svg/Washer';

export const services = [
  {
    id: 1,
    icon: <Refrigerator width="64px" height="64px" />,
    link: '/services/refrigerator',
    name: 'Refrigerator',
  },
  {
    id: 2,
    icon: <Cooktop width="64px" height="64px" />,
    link: '/services/cooktop',
    name: 'Cooktop',
  },
  {
    id: 3,
    icon: <Oven width="64px" height="64px" />,
    link: '/services/oven',
    name: 'Oven',
  },
  {
    id: 4,
    icon: <Dishwasher width="64px" height="64px" />,
    link: '/services/dishwasher',
    name: 'Dishwasher',
  },
  {
    id: 5,
    icon: <Microvawe width="64px" height="64px" />,
    link: '/services/microwave',
    name: 'Microwave',
  },
  {
    id: 6,
    icon: <Stove width="64px" height="64px" />,
    link: '/services/stove',
    name: 'Stove',
  },
  {
    id: 7,
    icon: <Washer width="64px" height="64px" />,
    link: '/services/washer',
    name: 'Washer',
  },
  {
    id: 8,
    icon: <Dryer width="64px" height="64px" />,
    link: '/services/dryer',
    name: 'Dryer',
  },
  {
    id: 9,
    icon: <ApplianceService iconKey="ice-machine" />,
    link: '/services/ice-machine',
    name: 'Ice Machine',
  },
  {
    id: 10,
    icon: <ApplianceService iconKey="range" />,
    link: '/services/range',
    name: 'Range',
  },
  {
    id: 11,
    icon: <ApplianceService iconKey="wine-cooler" />,
    link: '/services/wine-cooler',
    name: 'Wine Cooler',
  },
  {
    id: 12,
    icon: <ApplianceService iconKey="freezer" />,
    link: '/services/freezer',
    name: 'Freezer',
  },
  {
    id: 13,
    icon: <ApplianceService iconKey="garbage-disposal" />,
    link: '/services/garbage-disposal',
    name: 'Garbage Disposal',
  },
  {
    id: 14,
    icon: <ApplianceService iconKey="vent-hood" />,
    link: '/services/vent-hood',
    name: 'Vent Hood',
  },
  {
    id: 15,
    icon: <ApplianceService iconKey="kitchen-exhaust-fan" />,
    link: '/services/kitchen-exhaust-fan',
    name: 'Kitchen Exhaust Fan',
  },
  {
    id: 16,
    icon: <ApplianceService iconKey="range-hood-fan" />,
    link: '/services/range-hood-fan',
    name: 'Range Hood Fan',
  },
  {
    id: 17,
    icon: <ApplianceService iconKey="downdraft" />,
    link: '/services/downdraft',
    name: 'Downdraft',
  },
];
