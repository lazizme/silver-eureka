import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { discounts } from "@/data/mock-data";
import Link from "next/link";

export function DiscountHighlights() {
  const topDiscounts = discounts.slice(0, 3);

  return (
    <Card className="border-gray-200 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold">Top Discounts</CardTitle>
        <Link href="/discounts" className="text-sm text-blue-600 hover:underline">
          View all
        </Link>
      </CardHeader>
      <CardContent className="space-y-3">
        {topDiscounts.map((d) => (
          <div
            key={d.id}
            className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/50 p-3"
          >
            <span className="text-2xl">{d.image}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{d.product}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm font-bold text-green-600">
                  &euro;{d.newPrice.toFixed(2)}
                </span>
                <span className="text-xs text-gray-400 line-through">
                  &euro;{d.oldPrice.toFixed(2)}
                </span>
              </div>
            </div>
            <Badge className="bg-green-50 text-green-700 hover:bg-green-50">
              -{d.discountPercent}%
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
