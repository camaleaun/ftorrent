// The message under a number field that holds something else.
import { __, sprintf } from 'forge';

export const range = (min: number, max: number) => sprintf(__('Type a whole number from %d to %d.'), min, max);
