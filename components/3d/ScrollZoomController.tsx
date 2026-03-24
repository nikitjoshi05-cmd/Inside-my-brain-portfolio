import { useScrollZoom } from "@/hooks/useScrollZoom";

export default function ScrollZoomController() {
    // Encapsulate hook logic inside standard component structure to avoid 
    // polluting the parent ThreeJS root node.
    useScrollZoom();

    return null;
}
