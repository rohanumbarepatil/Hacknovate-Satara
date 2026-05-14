import { LocateFixed, MapPinHouse, Navigation } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useGeoLocation } from "@/hooks/useGeoLocation";

export const MapsPage = () => {
  const { position } = useGeoLocation();

  const src = position
    ? `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d5000!2d${position.lng}!3d${position.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1`
    : `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d60530.78!2d74.0!3d17.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1`;

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden p-0">
        <div className="relative h-[520px]">
          <iframe
            title="Live Map"
            src={src}
            className="h-full w-full border-0"
            loading="lazy"
            allowFullScreen
          />
          <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
            <Button variant="outline" className="bg-charcoal/80 backdrop-blur">
              <LocateFixed className="size-4" /> Live Location
            </Button>
            <Button variant="outline" className="bg-charcoal/80 backdrop-blur">
              <MapPinHouse className="size-4" /> Nearby Services
            </Button>
            <Button variant="outline" className="bg-charcoal/80 backdrop-blur">
              <Navigation className="size-4" /> Route Tracking
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
