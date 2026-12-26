"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@throwbackui/react/tabs";

export default function TabsDisabled() {
  return (
    <Tabs defaultValue="write" className="w-full max-w-sm">
      <TabsList aria-label="Comment">
        <TabsTrigger value="write">Write</TabsTrigger>
        <TabsTrigger value="preview" disabled>
          Preview
        </TabsTrigger>
      </TabsList>
      <TabsContent value="write">The preview opens once you have written something.</TabsContent>
    </Tabs>
  );
}
