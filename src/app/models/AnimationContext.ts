import { AnimationType } from "./AnimationType";
import { CardSpace } from "./CardSpace";

export class AnimationContext {
    private contenxtAnimationSpaces: CardSpace[] = [];

    add(cs: CardSpace) {
        this.contenxtAnimationSpaces.push(cs);
    }

    clearCurrentAnimations() {
        if (this.contenxtAnimationSpaces.length > 0) {
            this.contenxtAnimationSpaces.filter(ps => ps.interval !== undefined).forEach(ps => ps.stopAnimation());
            this.contenxtAnimationSpaces.length = 0;
        }
    }

    remove(cs: CardSpace) {
        if (this.contenxtAnimationSpaces.length > 0) {
            let index = this.contenxtAnimationSpaces.findIndex(c => c.id === cs.id);

            if (index > 0) {
                this.contenxtAnimationSpaces = this.contenxtAnimationSpaces.splice(index, 1);
            }
        }
    }
}