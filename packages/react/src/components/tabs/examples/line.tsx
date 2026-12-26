"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@throwbackui/react/tabs";

export default function TabsLine() {
  return (
    <Tabs defaultValue="activity" className="w-full max-w-lg">
      <TabsList variant="line" aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="files">Files</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="px-3">
        The new website goes live on March 3. Four of six pages are ready.
      </TabsContent>
      <TabsContent value="activity" className="px-3">
        Maya added two photos to the home page this morning.
      </TabsContent>
      <TabsContent value="files" className="px-3">
        Logo.svg, Home page.pdf and Photos.zip.
      </TabsContent>
    </Tabs>
  );
}
