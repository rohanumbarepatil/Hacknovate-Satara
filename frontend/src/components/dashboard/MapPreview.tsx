import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const MapPreview = () => (
  <Card className="overflow-hidden p-0">
    <div className="relative h-56">
      <iframe
        title="Live Map"
        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d60530.78!2d74.0!3d17.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1"
        className="h-full w-full border-0"
        loading="lazy"
        allowFullScreen
      />
      <div className="absolute bottom-3 right-3">
        <Link to="/maps">
          <Button variant="outline" className="bg-charcoal/80 backdrop-blur">Open Full Map</Button>
        </Link>
      </div>
    </div>
  </Card>
);
