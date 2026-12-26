"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@throwbackui/react/tabs";
import { ListIcon, MapIcon } from "lucide-react";

export default function TabsIcons() {
  return (
    <Tabs defaultValue="list" className="w-full max-w-xs">
      <TabsList aria-label="Show the stores as" className="w-full">
        <TabsTrigger value="list">
          <ListIcon />
          List
        </TabsTrigger>
        <TabsTrigger value="map">
          <MapIcon />
          Map
        </TabsTrigger>
      </TabsList>
      <TabsContent value="list">Three stores near you, the closest on Mill Street.</TabsContent>
      <TabsContent value="map">The map shows the same three stores.</TabsContent>
    </Tabs>
  );
}
