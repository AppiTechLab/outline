import type { AnyExtensionClass } from "@shared/editor/lib/types";
import BlockMenuExtension from "~/editor/extensions/BlockMenu";
import ClipboardTextSerializer from "~/editor/extensions/ClipboardTextSerializer";
import CommentGutterExtension from "~/editor/extensions/CommentGutter";
import DiagramsExtension from "@shared/editor/extensions/Diagrams";
import DocumentMenuExtension from "~/editor/extensions/DocumentMenu";
import DragHandle from "~/editor/extensions/DragHandle";
import EmojiMenuExtension from "~/editor/extensions/EmojiMenu";
import FindAndReplaceExtension from "~/editor/extensions/FindAndReplace";
import HoverPreviewsExtension from "~/editor/extensions/HoverPreviews";
import Keys from "~/editor/extensions/Keys";
import MentionMenuExtension from "~/editor/extensions/MentionMenu";
import PasteHandler from "~/editor/extensions/PasteHandler";
import PreventTab from "~/editor/extensions/PreventTab";
import SelectionToolbarExtension from "~/editor/extensions/SelectionToolbar";
import SmartText from "~/editor/extensions/SmartText";
import TableFilterExtension from "~/editor/extensions/TableFilter";
import TagHighlightExtension from "~/editor/extensions/TagHighlight";
import TagMenuExtension from "~/editor/extensions/TagMenu";

type Nodes = AnyExtensionClass[];

export const withUIExtensions = (nodes: Nodes) => [
  ...nodes,
  SmartText,
  PasteHandler,
  ClipboardTextSerializer,
  BlockMenuExtension,
  EmojiMenuExtension,
  MentionMenuExtension,
  // Offers the approved tag vocabulary on `#`. Provided by plugins/tags.
  TagMenuExtension,
  // Highlights #tags, makes them clickable, and emits per-occurrence anchors
  // so the tag browser can link to a specific line.
  TagHighlightExtension,
  DocumentMenuExtension,
  FindAndReplaceExtension,
  HoverPreviewsExtension,
  SelectionToolbarExtension,
  TableFilterExtension,
  CommentGutterExtension,
  DiagramsExtension,
  DragHandle,
  // Order these default key handlers last
  PreventTab,
  Keys,
];
