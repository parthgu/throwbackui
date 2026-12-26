import type { ComponentMeta } from "../../meta";

export default {
  title: "Avatar",
  group: "Data display",
  description: "A round picture of a person or a team, with initials when there is no picture.",
  use: [
    "A person or a team is shown next to what they wrote, own or are part of.",
    "Use AvatarGroup to show who is in a project or a chat, with a count when there are more than about four.",
    "Always add an AvatarFallback, because a picture can be missing or slow.",
  ],
  avoid: [
    "For a picture that people need to look at closely, use a normal `<img>`.",
    "For a status without a person, use Badge.",
    "To make it open something, put it inside a Button or a link, so it can be reached with the keyboard.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "The name is in `alt`, because the avatar stands alone." },
    { name: "with-name", title: "Next to a name", description: "The name is already there, so `alt` is empty and the initials are hidden from screen readers." },
    { name: "fallback", title: "Without a picture", description: "Initials or an icon, when the picture is missing or there is none." },
    { name: "group", title: "Group", description: "The count takes the size of the avatars next to it." },
    { name: "sizes", title: "Sizes", description: "32, 40 and 48 px, the same as Button." },
  ],
  anatomy: `<AvatarGroup>
  <Avatar>
    <AvatarImage />
    <AvatarFallback />
    <AvatarBadge />
  </Avatar>
  <AvatarGroupCount />
</AvatarGroup>`,
  customize: [
    { text: "Any `size-*` class works on the avatar.", code: `<Avatar className="size-16">` },
    { text: "The ring around a group and a badge is white, like a card. On the gray page, give it that color.", code: `<AvatarGroup className="*:ring-tb-canvas!">` },
    { text: "For a picture from `next/image`, pass it to `render`.", code: `<AvatarImage render={<Image src="/maya.jpg" width={40} height={40} alt="Maya Rao" />} />` },
  ],
  accessibility: [
    "When the avatar stands alone, put the person's name in `alt`.",
    "When the name is next to it, use `alt=\"\"` and put `aria-hidden=\"true\"` on the fallback. Otherwise the name is read twice.",
    "Until the picture has loaded, the fallback is read instead, so people hear \"M R\". If that matters, put `role=\"img\"` and `aria-label=\"Maya Rao\"` on the Avatar, and leave `alt` empty. The group example does this.",
    "The dot of AvatarBadge is only a color, so say what it means in words nearby or with `sr-only` text.",
    "The initials wait 0.3 seconds when a picture is on its way, so they don't flash before a quick one.",
  ],
  props: {
    AvatarImage: ["src", "alt", ["keepMounted", "Keeps the picture in the page while it loads. Turn it off to add it only once it has loaded."], "onLoadingStatusChange"],
    AvatarFallback: ["delay"],
  },
  shadcn: {
    page: "avatar",
    differences: [
      "Larger, to match our buttons: 32, 40 and 48 px instead of 24, 32 and 40.",
      "`keepMounted` is on by default, so the picture is part of the first HTML and loads sooner.",
    ],
  },
  baseUi: "avatar",
  related: ["badge", "bubble", "card"],
} satisfies ComponentMeta;
