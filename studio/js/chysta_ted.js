// Studio – co se chystá právě teď (plán motoru + položky Studia); bez zásilek v zařízení. Kvůli otázce „ten den už něco vychází?“.

import { S, jeMichal } from './jadro.js';
import { chystaSe } from './chysta_data.js';

export const chystaTed = () => chystaSe(S.plan, (S.data && S.data.polozky) || [], [], jeMichal(), Date.now(), S.odesila);
