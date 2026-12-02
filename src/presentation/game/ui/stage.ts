import { Scale, Scenes, type Scene } from "phaser";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";

/** Runs `layout` now and whenever the view resizes, until the scene shuts down. */
export function onViewResize(scene: Scene, layout: () => void): void {
  layout();
  scene.scale.on(Scale.Events.RESIZE, layout);
  scene.events.once(Scenes.Events.SHUTDOWN, () => scene.scale.off(Scale.Events.RESIZE, layout));
}

/** Keeps a scene laid out for the 640×360 stage centred in a view that may be larger. */
export function centreStage(scene: Scene): void {
  onViewResize(scene, () => {
    scene.cameras.main
      .setSize(scene.scale.width, scene.scale.height)
      .centerOn(SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2);
  });
}

/** Where the stage's top-left corner sits in view coordinates, for objects fixed to the screen. */
export function stageOffset(scene: Scene): { readonly x: number; readonly y: number } {
  return {
    x: Math.floor((scene.scale.width - SCREEN_WIDTH) / 2),
    y: Math.floor((scene.scale.height - SCREEN_HEIGHT) / 2),
  };
}
