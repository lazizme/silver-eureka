import { housingListings } from "@/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Maximize,
  BedDouble,
  CheckCircle,
  Phone,
  ArrowLeft,
  Wifi,
  Car,
  Waves,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="h-4 w-4" />,
  Parking: <Car className="h-4 w-4" />,
  "Washing Machine": <Waves className="h-4 w-4" />,
};

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = housingListings.find((l) => l.id === id);

  if (!listing) return notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/housing"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to listings
      </Link>

      {/* Image */}
      <div className="relative h-64 sm:h-96 rounded-xl overflow-hidden bg-gray-100">
        <Image
          src={listing.image}
          alt={listing.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 800px"
          priority
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">{listing.title}</h1>
              {listing.verified && (
                <Badge className="bg-green-50 text-green-700 hover:bg-green-50">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Verified
                </Badge>
              )}
            </div>
            <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {listing.location}
              </span>
              <span className="flex items-center gap-1">
                <BedDouble className="h-4 w-4" />
                {listing.rooms} room{listing.rooms > 1 ? "s" : ""}
              </span>
              <span className="flex items-center gap-1">
                <Maximize className="h-4 w-4" />
                {listing.area} m&sup2;
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {listing.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900">Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{listing.description}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900">Amenities</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {listing.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-700"
                >
                  {amenityIcons[amenity] || <CheckCircle className="h-4 w-4 text-green-500" />}
                  {amenity}
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
            <MapPin className="mx-auto h-8 w-8 text-gray-400" />
            <p className="mt-2 text-sm text-gray-500">Map view coming soon</p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sticky top-24">
            <p className="text-3xl font-bold text-blue-700">&euro;{listing.price}</p>
            <p className="text-sm text-gray-500">per month</p>

            <div className="mt-4 space-y-2 border-t border-gray-100 pt-4">
              <p className="text-sm font-medium text-gray-900">{listing.contactName}</p>
              <p className="text-sm text-gray-500">{listing.contactPhone}</p>
            </div>

            <Button className="mt-4 w-full bg-blue-700 hover:bg-blue-800">
              <Phone className="mr-2 h-4 w-4" />
              Contact
            </Button>

            <p className="mt-3 text-center text-xs text-gray-400">Posted {listing.postedAt}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
