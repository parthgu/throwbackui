"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@throwbackui/react/tabs";

export default function TabsVertical() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="w-full max-w-md">
      <TabsList aria-label="Settings">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="alerts">Alerts</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="py-2.5">
        Your name and photo, as other people see them.
      </TabsContent>
      <TabsContent value="alerts" className="py-2.5">
        What we tell you about, and where.
      </TabsContent>
      <TabsContent value="billing" className="py-2.5">
        Your plan, your card and past invoices.
      </TabsContent>
    </Tabs>
  );
}
