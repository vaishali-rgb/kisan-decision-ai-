/**
 * Grounded Agricultural Market Data Layer
 * Modeled for real APMCs, Local Village Traders, and FPOs across India
 */

import { CROP_MARKET_DATABASE } from './mandi-catalog';
import { identifyCropFromTranscript as identifyFromDb } from './mandi-types';

export * from './mandi-types';
export * from './mandi-catalog';

export function identifyCropFromTranscript(text: string) {
  return identifyFromDb(text, CROP_MARKET_DATABASE);
}
