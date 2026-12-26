"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@throwbackui/react/tabs";

export default function TabsBasic() {
  return (
    <Tabs defaultValue="details" className="w-full max-w-sm">
      <TabsList aria-label="About this backpack">
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="shipping">Shipping</TabsTrigger>
        <TabsTrigger value="returns">Returns</TabsTrigger>
      </TabsList>
      <TabsContent value="details">
        A 20 liter backpack in recycled nylon, with a sleeve for a 14 inch laptop.
      </TabsContent>
      <TabsContent value="shipping">
        Sent the next working day. Delivery takes two to four days.
      </TabsContent>
      <TabsContent value="returns">
        Send it back within 30 days, unused, and we return the full price.
      </TabsContent>
    </Tabs>
  );
}
