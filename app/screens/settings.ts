// What the person chooses for this computer, ticked in the first run and in the preferences.
import { state } from 'forge';

export const autostart = state(false, { save: 'startWithSystem', autostart: true });
export const isDefault = state(false, { save: 'isDefault', associate: true });
