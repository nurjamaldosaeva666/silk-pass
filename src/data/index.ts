import type { Place, PlaceImage } from '../types';
import placesJson from './places.json';
import imagesJson from './images.json';

export const places = placesJson as Place[];
export const images = imagesJson as Record<string, PlaceImage>;
export const placeById = new Map(places.map((p) => [p.id, p]));
