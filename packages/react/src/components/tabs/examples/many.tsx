"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@throwbackui/react/tabs";

const months = [
  { name: "January", rain: 58 },
  { name: "February", rain: 44 },
  { name: "March", rain: 41 },
  { name: "April", rain: 46 },
  { name: "May", rain: 51 },
  { name: "June", rain: 49 },
  { name: "July", rain: 45 },
  { name: "August", rain: 53 },
];

export default function TabsMany() {
  return (
    <Tabs defaultValue="May" className="w-full max-w-md">
      <TabsList aria-label="Month">
        {months.map(({ name }) => (
          <TabsTrigger key={name} value={name}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {months.map(({ name, rain }) => (
        <TabsContent key={name} value={name}>
          It usually rains {rain} mm in {name}.
        </TabsContent>
      ))}
    </Tabs>
  );
}
