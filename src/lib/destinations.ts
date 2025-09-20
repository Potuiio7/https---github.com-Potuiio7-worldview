
export type Destination = {
  id: string;
  name: string;
  description: string;
  imageId: string;
};

export const destinations: Destination[] = [
  {
    id: 'eiffel-tower',
    name: 'Eiffel Tower',
    description: 'Iconic landmark in Paris, France.',
    imageId: 'dest_eiffel',
  },
  {
    id: 'cape-coast-castle',
    name: 'Cape Coast Castle',
    description: 'A historical fortification in Ghana.',
    imageId: 'dest_ghana',
  },
  {
    id: 'great-wall',
    name: 'Great Wall of China',
    description: 'A series of fortifications across China.',
    imageId: 'dest_great_wall',
  },
  {
    id: 'machu-picchu',
    name: 'Machu Picchu',
    description: 'Incan citadel in the Andes Mountains, Peru.',
    imageId: 'dest_machu_picchu',
  },
  {
    id: 'pyramids-giza',
    name: 'Pyramids of Giza',
    description: 'Ancient wonders of the world in Egypt.',
    imageId: 'dest_giza',
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    description: 'Ivory-white marble mausoleum in Agra, India.',
    imageId: 'dest_taj_mahal',
  },
  {
    id: 'colosseum',
    name: 'Colosseum',
    description: 'An ancient amphitheater in the center of Rome, Italy.',
    imageId: 'dest_colosseum',
  },
  {
    id: 'petra',
    name: 'Petra',
    description: 'A historical and archaeological city in southern Jordan.',
    imageId: 'dest_petra',
  },
  {
    id: 'christ-the-redeemer',
    name: 'Christ the Redeemer',
    description: 'A famous statue of Jesus Christ in Rio de Janeiro, Brazil.',
    imageId: 'dest_christ_redeemer',
  },
  {
    id: 'stonehenge',
    name: 'Stonehenge',
    description: 'A prehistoric monument in Wiltshire, England.',
    imageId: 'dest_stonehenge',
  },
  {
    id: 'angkor-wat',
    name: 'Angkor Wat',
    description: 'A temple complex in Cambodia.',
    imageId: 'dest_angkor_wat',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    description: 'A stunning volcanic island in Greece.',
    imageId: 'dest_santorini',
  },
];
