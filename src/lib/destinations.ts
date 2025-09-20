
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
];
