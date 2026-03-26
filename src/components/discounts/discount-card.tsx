import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { type Discount } from "@/data/mock-data";

const storeColors: Record<string, string> = {
  Rimi: "bg-red-50 text-red-700",
  Maxima: "bg-yellow-50 text-yellow-700",
  Lidl: "bg-blue-50 text-blue-700",
};

interface DiscountCardProps {
  discount: Discount;
}

export function DiscountCard({ discount }: DiscountCardProps) {
  return (
    <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <span className="text-4xl">{discount.image}</span>
          <Badge className="bg-green-50 text-green-700 hover:bg-green-50 text-sm font-bold">
            -{discount.discountPercent}%
          </Badge>
        </div>

        <h3 className="mt-3 font-semibold text-gray-900">{discount.product}</h3>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-green-600">
            &euro;{discount.newPrice.toFixed(2)}
          </span>
          <span className="text-sm text-gray-400 line-through">
            &euro;{discount.oldPrice.toFixed(2)}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <Badge className={`${storeColors[discount.store] || ""} text-xs`}>
            {discount.store}
          </Badge>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="h-3 w-3" />
            Until {discount.expiresAt}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
