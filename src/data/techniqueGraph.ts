import type { TechniqueId } from '../engine/types';

/** The nearest technique for the comparison table on each guide. */
export const COMPARE_WITH: Record<TechniqueId, TechniqueId> = {
  'naked-single': 'hidden-single',
  'hidden-single': 'naked-single',
  'naked-pair': 'hidden-pair',
  'pointing-pair': 'box-line-reduction',
  'box-line-reduction': 'pointing-pair',
  'hidden-pair': 'naked-pair',
  'naked-triple': 'naked-pair',
  'x-wing': 'swordfish',
  'xy-wing': 'x-wing',
  swordfish: 'x-wing',
};

/** The two techniques each guide links to as the most closely related. */
export const RELATED: Record<TechniqueId, [TechniqueId, TechniqueId]> = {
  'naked-single': ['hidden-single', 'naked-pair'],
  'hidden-single': ['naked-single', 'pointing-pair'],
  'naked-pair': ['hidden-pair', 'naked-triple'],
  'pointing-pair': ['box-line-reduction', 'hidden-single'],
  'box-line-reduction': ['pointing-pair', 'naked-pair'],
  'hidden-pair': ['naked-pair', 'naked-triple'],
  'naked-triple': ['naked-pair', 'hidden-pair'],
  'x-wing': ['swordfish', 'xy-wing'],
  'xy-wing': ['x-wing', 'naked-pair'],
  swordfish: ['x-wing', 'xy-wing'],
};
