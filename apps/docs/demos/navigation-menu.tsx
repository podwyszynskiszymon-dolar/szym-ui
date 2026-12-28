"use client";

import { NavigationMenu } from "szym-ui";

const services = [
  { title: "Portraits", text: "Studio and outdoor sessions", href: "#portraits" },
  { title: "Weddings", text: "Full-day coverage for two", href: "#weddings" },
  { title: "Products", text: "Clean shots for your shop", href: "#products" },
  { title: "Prints", text: "Framed and ready to hang", href: "#prints" },
];

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu.Root aria-label="Studio">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Services</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <ul className="grid gap-1 sm:w-[460px] sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.title}>
                  <NavigationMenu.Link variant="card" href={service.href}>
                    <span className="font-semibold">{service.title}</span>
                    <span className="mt-1 block text-muted-foreground">{service.text}</span>
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>About</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <div className="w-64">
              <NavigationMenu.Link variant="card" href="#studio">Our studio</NavigationMenu.Link>
              <NavigationMenu.Link variant="card" href="#team">The team</NavigationMenu.Link>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#contact">Contact</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
