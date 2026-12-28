"use client";

import { Combobox } from "szym-ui";

const cities = ["Gdańsk", "Katowice", "Kraków", "Lublin", "Łódź", "Poznań", "Szczecin", "Warszawa", "Wrocław"];

export default function ComboboxDemo() {
  return (
    <div className="w-full max-w-xs">
      <Combobox.Root items={cities}>
        <Combobox.Input aria-label="City" placeholder="Search cities" clearable />
        <Combobox.Content>
          <Combobox.Empty>No city matches.</Combobox.Empty>
          <Combobox.List>
            {(city: string) => (
              <Combobox.Item key={city} value={city}>
                {city}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </div>
  );
}
