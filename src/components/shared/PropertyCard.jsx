import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PropertyCard = ({ property, className }) => {
  return (
    <article
      className={cn(
        "group h-full overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-transform duration-200 hover:shadow-lg",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.imageUrl}
          alt={`${property.title} property image`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <Card className="rounded-none border-0 shadow-none">
        <CardContent className="space-y-2 p-5">
          <h3 className="text-lg font-semibold leading-tight">{property.title}</h3>
          <p className="text-sm text-muted-foreground">From</p>
          <p className="text-2xl font-bold tracking-tight">{property.price}</p>
          <p className="text-sm text-muted-foreground">Area {property.area}</p>
          {property.tag ? (
            <div className="pt-1">
              <Badge variant="primary">{property.tag}</Badge>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </article>
  );
};

export default PropertyCard;
