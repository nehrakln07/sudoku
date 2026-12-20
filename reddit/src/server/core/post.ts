import { EntrypointHeight, reddit } from '@devvit/web/server';

export const POST_TITLE = 'Sudoku Toki: play a free Sudoku right here in Reddit';

/** Creates the interactive post. The default entrypoint (splash.html) is the inline launch screen. */
export async function createPost() {
  return await reddit.submitCustomPost({
    title: POST_TITLE,
    entry: 'default',
    // The webviews are dark by default, so both modes use the dark background (no light flash while loading).
    styles: {
      height: EntrypointHeight.REGULAR,
      backgroundColor: '#13161EFF',
      backgroundColorDark: '#13161EFF',
    },
  });
}
