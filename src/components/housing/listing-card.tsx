import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, CheckCircle, Maximize } from "lucide-react";
import { type HousingListing } from "@/data/mock-data";
import Link from "next/link";
import Image from "next/image";

interface ListingCardProps {
  listing: HousingListing;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/housing/${listing.id}`}>
      <Card className="overflow-hidden border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="relative h-48 bg-gray-100">
          <Image
            src={listing.image}
            alt={listing.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {listing.verified && (
            <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-green-700 backdrop-blur-sm">
              <CheckCircle className="h-3 w-3" />
              Verified
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-gray-900 line-clamp-1">{listing.title}</h3>
            <span className="shrink-0 text-lg font-bold text-blue-700">
              &euro;{listing.price}
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-3 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {listing.location}
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="h-3.5 w-3.5" />
              {listing.area} m&sup2;
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {listing.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-gray-100 text-gray-600 text-[11px]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
