"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GraduationCap, Mail, Bookmark, Home, Settings } from "lucide-react";
import { currentUser, housingListings, discounts } from "@/data/mock-data";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Profile header */}
      <Card className="border-gray-200 shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-blue-100 text-blue-700 text-2xl font-bold">
                {currentUser.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">{currentUser.name}</h1>
              <p className="mt-1 text-sm text-gray-500">{currentUser.bio}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <GraduationCap className="h-4 w-4" />
                  {currentUser.university}
                </span>
                <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                  Year {currentUser.year} — {currentUser.major}
                </Badge>
                <span className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  {currentUser.email}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="saved" className="w-full">
        <TabsList className="w-full justify-start bg-white border border-gray-200 rounded-xl p-1 h-auto">
          <TabsTrigger value="saved" className="gap-1.5 rounded-lg data-[state=active]:bg-gray-100">
            <Bookmark className="h-4 w-4" />
            Saved Items
          </TabsTrigger>
          <TabsTrigger value="listings" className="gap-1.5 rounded-lg data-[state=active]:bg-gray-100">
            <Home className="h-4 w-4" />
            My Listings
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-1.5 rounded-lg data-[state=active]:bg-gray-100">
            <Settings className="h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="saved" className="mt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Sample saved discounts */}
            {discounts.slice(0, 4).map((d) => (
              <Card key={d.id} className="border-gray-200 shadow-sm">
                <CardContent className="flex items-center gap-3 p-4">
                  <span className="text-2xl">{d.image}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{d.product}</p>
                    <p className="text-xs text-gray-500">{d.store}</p>
                  </div>
                  <Badge className="bg-green-50 text-green-700 hover:bg-green-50">
                    -{d.discountPercent}%
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="listings" className="mt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {housingListings.slice(0, 2).map((l) => (
              <Card key={l.id} className="border-gray-200 shadow-sm">
                <CardContent className="p-4">
                  <h3 className="font-medium text-gray-900">{l.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{l.location}</p>
                  <p className="mt-2 text-lg font-bold text-blue-700">&euro;{l.price}/mo</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="mt-4">
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Display Name</label>
                <Input defaultValue={currentUser.name} className="mt-1.5" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Email</label>
                <Input defaultValue={currentUser.email} className="mt-1.5" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">University</label>
                <Input defaultValue={currentUser.university} className="mt-1.5" />
              </div>
              <Button className="bg-blue-700 hover:bg-blue-800">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
