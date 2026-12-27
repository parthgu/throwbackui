import type { ComponentMeta } from "../../meta";

export default {
  title: "Avatar",
  group: "Data display",
  description: "A round profile picture for a person or team, with initials as a fallback.",
  use: [
    "To show who wrote, owns or belongs to something.",
    "Use AvatarGroup to show the members of a project or chat. After about four, show a count for the rest.",
    "Always add an AvatarFallback, in case the image is missing or slow to load.",
  ],
  avoid: [
    "For a photo that should be viewed in detail, use a normal `<img>`.",
    "For a status without a person, use Badge.",
    "To make it open something, put it inside a Button or a link, so it can be reached with the keyboard.",
  ],
  examples: [
    { name: "basic", title: "Basic", description: "The name is in `alt`, because the avatar stands alone." },
    { name: "with-name", title: "Next to a name", description: "The name is already in the text, so `alt` is empty and the initials are hidden from screen readers." },
    { name: "fallback", title: "Fallback", description: "Initials or an icon, for when there is no image or it fails to load." },
    { name: "group", title: "Group", description: "The count matches the size of the avatars." },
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
    { text: "The ring in a group and around a badge has the color of a card. On the page background, change it to match.", code: `<AvatarGroup className="*:ring-tb-canvas!">` },
    { text: "For a picture from `next/image`, pass it to `render`.", code: `<AvatarImage render={<Image src="/maya.jpg" width={40} height={40} alt="Maya Rao" />} />` },
  ],
  accessibility: [
    "When the avatar stands alone, put the person's name in `alt`.",
    "When the name is next to it, use `alt=\"\"` and put `aria-hidden=\"true\"` on the fallback. Otherwise the name is read twice.",
    "Until the image has loaded, and when there is none, screen readers read the fallback, for example \"M R\". If that matters, put `role=\"img\"` and `aria-label=\"Maya Rao\"` on the Avatar, and leave `alt` empty. The group example does this.",
    "The dot of AvatarBadge is only a color, so also describe it in nearby text or with `sr-only` text.",
    "The fallback waits 0.3 seconds while an image loads, so it doesn't flash.",
  ],
  props: {
    AvatarImage: [["src", "The address of the picture."], ["alt", "Describes the picture. Leave it empty if the name is next to it."], ["keepMounted", "Keeps the picture in the page while it loads. Turn it off to add it only once it has loaded."], "onLoadingStatusChange"],
    AvatarFallback: ["delay"],
  },
  shadcn: {
    page: "avatar",
    differences: [
      "The sizes match Button: 32, 40 and 48 px instead of 24, 32 and 40.",
      "`keepMounted` is on by default, so the picture is part of the first HTML and loads sooner.",
    ],
  },
  baseUi: "avatar",
  related: ["badge", "bubble", "card"],
} satisfies ComponentMeta;
