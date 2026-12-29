import civil from '@/assets/photos/civil.jpg';
import craneHall from '@/assets/photos/crane-hall.jpg';
import diningRoom from '@/assets/photos/dining-room.jpg';
import kitchen from '@/assets/photos/kitchen.jpg';
import mep from '@/assets/photos/mep.jpg';
import mezzanine from '@/assets/photos/mezzanine.jpg';
import rooftop from '@/assets/photos/rooftop.jpg';
import stoneHouse from '@/assets/photos/stone-house.jpg';
import stoneTile from '@/assets/photos/stone-tile.jpg';
import waterproofing from '@/assets/photos/waterproofing.jpg';
import whiteHouse from '@/assets/photos/white-house.jpg';
import woodKitchen from '@/assets/photos/wood-kitchen.jpg';

export type Trade = 'civil' | 'mep' | 'renovation' | 'facilities' | 'industrial';

export const services: {
  id: Trade; name: string; short: string; detail: string; photo: ImageMetadata; alt: string; list: string[];
}[] = [
  {
    id: 'civil', name: 'Civil construction', short: 'Civil construction',
    detail: 'New homes and buildings from the ground up, with your architect or one of ours.',
    photo: civil, alt: 'A three-storey concrete frame going up, with two builders on the top floor',
    list: ['Custom homes', 'Extensions', 'Mezzanine floors', 'Offices', 'Design and planning', 'Permits'],
  },
  {
    id: 'mep', name: 'MEP works', short: 'MEP works',
    detail: 'Power, cooling, plumbing, drainage and controls, put in and kept running.',
    photo: mep, alt: 'A plant room with pumps, pipes and ducts',
    list: ['Chillers and boilers', 'Air handling', 'Cooling towers', 'Electrical power', 'Plumbing and piping', 'HVAC controls'],
  },
  {
    id: 'renovation', name: 'Renovation and waterproofing', short: 'Renovation and waterproofing',
    detail: 'Kitchens, baths and whole houses, room by room or all at once.',
    photo: waterproofing, alt: 'A worker rolling waterproofing onto a flat roof',
    list: ['Kitchens', 'Bathrooms', 'Whole houses', 'Tile work', 'Living spaces', 'Waterproofing'],
  },
  {
    id: 'facilities', name: 'Facilities management (IFM)', short: 'Facilities management',
    detail: 'Generators, compressed air, fire safety, grounds and a help desk, run for you.',
    photo: rooftop, alt: 'A technician checking a row of chillers on a rooftop',
    list: ['Backup generators', 'Fire safety', 'Compressed air', 'Grounds', 'Security', 'Help desk'],
  },
  {
    id: 'industrial', name: 'Industrial engineering', short: 'Industrial engineering',
    detail: 'Cranes, conveyors, process cleaning and planned maintenance for factories.',
    photo: craneHall, alt: 'An empty factory hall with a yellow overhead crane',
    list: ['Overhead cranes', 'Conveyors and robots', 'Process cleaning', 'Wastewater plants', 'Vibration analysis', 'Thermography'],
  },
];

export const jobs = [
  { id: 'mezzanine', name: 'Mezzanine offices, 5,000 sq ft', place: 'Industrial building', kind: 'offices', photo: mezzanine, alt: 'Lit offices on a steel mezzanine above a factory floor' },
  { id: 'kitchen', name: 'A kitchen in four weeks', place: 'Dar es Salaam, 2021', kind: 'kitchens', photo: kitchen, alt: 'A white kitchen behind a dark dining table' },
  { id: 'old-house', name: 'An old, big house remodelled', place: 'Arusha, 2021', kind: 'houses', photo: diningRoom, alt: 'A sunny dining corner with a round table and black chairs' },
  { id: 'whole-house', name: 'Whole house renovated, 2,500 sq ft added', place: 'Private home', kind: 'houses', photo: whiteHouse, alt: 'A white and timber two-storey house behind a garden path' },
  { id: 'series', name: 'A series of complex renovations', place: 'Tanga', kind: 'houses', photo: stoneHouse, alt: 'A stone and timber house with a covered porch' },
  { id: 'tile', name: 'Kitchen and tile work', place: 'Mr. Amit’s home', kind: 'kitchens', photo: woodKitchen, alt: 'A kitchen with timber cupboards and a stone splashback' },
];

/** Client words are quoted exactly from the company profile. {photo} marks where the picture sits in the line. */
export const clients = [
  {
    id: 'kitchen', short: 'Like clockwork', by: 'Home client, Dar es Salaam',
    big: 'This project went {photo} off_like clockwork.', job: 'Kitchen, four weeks from demolition, 2021',
    words: 'The demolition was quick and clean; the cabinets were installed with care and attention to detail.', photo: kitchen,
  },
  {
    id: 'mezzanine', short: 'Counted on to deliver', by: 'Client, mezzanine offices',
    big: 'Counted on {photo} to deliver.', job: 'Offices, home renovation and extension',
    words: 'I would highly recommend Natarajan and Built-Well Construction for any future projects you are considering.', photo: mezzanine,
  },
  {
    id: 'charita', short: 'Always followed the schedule', by: 'Mr. Charita, Arusha',
    big: 'Always followed {photo} the schedule.', job: 'Interior designer, parts of a big, old house, 2021',
    words: 'Thoughtful and creative in problem-solving situations that occur so often at every job.', photo: diningRoom,
  },
  {
    id: 'amit', short: 'Beautifully crafted tile work', by: 'Mr. Amit, kitchen and tiles',
    big: 'Beautifully crafted {photo} tile work.', job: 'Kitchen and tile work',
    words: 'Every day I look at my beautiful kitchen and admire the design and craftsmanship.', photo: stoneTile,
  },
];
