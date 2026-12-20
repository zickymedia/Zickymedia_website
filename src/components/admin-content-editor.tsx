"use client";

import { useState } from "react";
import type { CmsJson, CmsKey } from "@/lib/site-content";

const sections: { key: CmsKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "why", label: "Why choose us" },
  { key: "contact", label: "Contact" },
  { key: "blog", label: "Blog" },
  { key: "site", label: "Navigation & footer" },
];

const homeSectionLabels: Record<string, string> = {
  seo: "SEO",
  hero: "Hero",
  services: "Services",
  stats: "Stats",
  approach: "Approach",
  process: "Process",
  testimonials: "Testimonials",
  blogSection: "Blog section",
  cta: "Call to action",
};

type ContentMap = Record<CmsKey, CmsJson>;
type PathSegment = string | number;

function isObject(value: CmsJson): value is { [key: string]: CmsJson } {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function labelFor(key: string) {
  const labels: Record<string, string> = {
    seo: "Search engine settings",
    imageUrl: "Image URL",
    imageAlt: "Image description",
    href: "Link URL",
    cta: "Call to action",
    cards: "Cards",
    posts: "Articles",
    sections: "Article sections",
    legalLinks: "Legal labels",
    serviceOptions: "Service options",
    linkHref: "Button URL",
    linkLabel: "Button label",
    testimonials: "Testimonials",
    items: "Testimonials",
    quote: "Testimonial quote",
    role: "Person role",
    company: "Company",
    name: "Person name",
  };
  return labels[key] ?? key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/\bUrl\b/g, "URL")
    .replace(/^./, (character) => character.toUpperCase());
}

function emptyLike(value: CmsJson, key = ""): CmsJson {
  if (Array.isArray(value)) return [];
  if (isObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([childKey, child]) => [
        childKey,
        emptyLike(child, childKey),
      ]),
    );
  }
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return value;
  if (value === null) return null;
  if (key === "twitterCard" || key === "icon") return value;
  return "";
}

function updateAtPath(
  value: CmsJson,
  path: PathSegment[],
  nextValue: CmsJson,
): CmsJson {
  if (path.length === 0) return nextValue;
  const [segment, ...rest] = path;

  if (Array.isArray(value) && typeof segment === "number") {
    return value.map((item, index) =>
      index === segment ? updateAtPath(item, rest, nextValue) : item,
    );
  }

  if (isObject(value) && typeof segment === "string") {
    return {
      ...value,
      [segment]: updateAtPath(value[segment] ?? null, rest, nextValue),
    };
  }

  return value;
}

function getAtPath(value: CmsJson, path: PathSegment[]): CmsJson | undefined {
  let current: CmsJson | undefined = value;
  for (const segment of path) {
    if (Array.isArray(current) && typeof segment === "number") {
      current = current[segment] ?? current[0];
    } else if (isObject(current) && typeof segment === "string") {
      current = current[segment];
    } else {
      return undefined;
    }
  }
  return current;
}

function CmsField({
  label,
  value,
  path,
  defaults,
  onChange,
}: {
  label: string;
  value: CmsJson;
  path: PathSegment[];
  defaults: CmsJson;
  onChange: (path: PathSegment[], value: CmsJson) => void;
}) {
  if (Array.isArray(value)) {
    const defaultArray = getAtPath(defaults, path);
    const example = Array.isArray(defaultArray) ? defaultArray[0] : value[0];
    return (
      <fieldset className="cms-group cms-list">
        <legend>{label}</legend>
        {value.map((item, index) => {
          const itemTitle =
            isObject(item) &&
            ["title", "label", "name", "slug", "heading", "value"].find(
              (key) => typeof item[key] === "string" && item[key],
            );
          const title = itemTitle && isObject(item) ? item[itemTitle] : null;
          return (
            <div className="cms-list-item" key={`${label}-${index}`}>
              <div className="cms-list-heading">
                <strong>
                  {typeof title === "string" ? title : `${label} ${index + 1}`}
                </strong>
                <button
                  type="button"
                  className="cms-remove-button"
                  onClick={() =>
                    onChange(
                      path,
                      value.filter((_, itemIndex) => itemIndex !== index),
                    )
                  }
                  aria-label={`Remove ${label} ${index + 1}`}
                >
                  Remove
                </button>
              </div>
              <CmsField
                label={`${label} ${index + 1}`}
                value={item}
                path={[...path, index]}
                defaults={defaults}
                onChange={onChange}
              />
            </div>
          );
        })}
        <button
          type="button"
          className="cms-add-button"
          onClick={() =>
            onChange(
              path,
              [...value, example === undefined ? "" : emptyLike(example)],
            )
          }
        >
          Add {label.replace(/s$/, "")}
        </button>
      </fieldset>
    );
  }

  if (isObject(value)) {
    return (
      <fieldset className="cms-group">
        <legend>{label}</legend>
        <div className="cms-fields">
          {Object.entries(value).map(([key, child]) => (
            <CmsField
              key={key}
              label={labelFor(key)}
              value={child}
              path={[...path, key]}
              defaults={defaults}
              onChange={onChange}
            />
          ))}
        </div>
      </fieldset>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="cms-toggle">
        <input
          type="checkbox"
          checked={value}
          onChange={(event) => onChange(path, event.target.checked)}
        />
        <span>{label}</span>
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <label className="cms-field">
        <span>{label}</span>
        <input
          type="number"
          value={value}
          onChange={(event) => onChange(path, Number(event.target.value))}
        />
      </label>
    );
  }

  const textValue = typeof value === "string" ? value : "";
  const isLongText =
    textValue.length > 90 ||
    /copy|description|excerpt|intro|body|quote/i.test(label);
  if (label === "Twitter Card") {
    return (
      <label className="cms-field">
        <span>{label}</span>
        <select
          value={textValue}
          onChange={(event) => onChange(path, event.target.value)}
        >
          <option value="summary">Summary</option>
          <option value="summary_large_image">Summary with large image</option>
        </select>
      </label>
    );
  }
  return (
    <label className="cms-field">
      <span>{label}</span>
      {isLongText ? (
        <textarea
          rows={3}
          value={textValue}
          onChange={(event) => onChange(path, event.target.value)}
        />
      ) : (
        <input
          type="text"
          inputMode={label.endsWith("URL") ? "url" : undefined}
          value={textValue}
          onChange={(event) => onChange(path, event.target.value)}
        />
      )}
    </label>
  );
}

export function AdminContentEditor({
  initialContent,
  initialSection = "home",
}: {
  initialContent: ContentMap;
  initialSection?: CmsKey;
}) {
  const [content, setContent] = useState(initialContent);
  const [activeKey, setActiveKey] = useState<CmsKey>(initialSection);
  const [activeHomeSection, setActiveHomeSection] = useState("seo");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  const updateContent = (path: PathSegment[], value: CmsJson) => {
    setContent((current) => ({
      ...current,
      [activeKey]: updateAtPath(current[activeKey], path, value),
    }));
    setMessage("");
  };

  const saveContent = async () => {
    setIsSaving(true);
    setMessage("");
    try {
      const response = await fetch(`/api/admin/content/${activeKey}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: content[activeKey] }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        setMessage(result.error ?? "Could not save this content.");
        return;
      }
      setMessage("Saved and published.");
    } catch {
      setMessage("Could not save this content. Check your connection and try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const selectedSection = sections.find((section) => section.key === activeKey);
  const homeContent = content.home;
  const homeSectionKeys = isObject(homeContent) ? Object.keys(homeContent) : [];
  const selectedHomeSection = homeSectionKeys.includes(activeHomeSection)
    ? activeHomeSection
    : homeSectionKeys[0];
  const selectedHomeSectionLabel = selectedHomeSection
    ? homeSectionLabels[selectedHomeSection] ?? labelFor(selectedHomeSection)
    : "Home";

  return (
    <section className="cms-editor">
      <div className="cms-intro">
        <p className="eyebrow">Website content</p>
        <h1>Manage your pages</h1>
        <p>
          Update page copy, links, search settings, navigation, footer and blog
          articles. Saved changes are published immediately.
        </p>
      </div>
      <nav className="cms-tabs" aria-label="Content sections">
        {sections.map((section) => (
          <button
            type="button"
            key={section.key}
            className={section.key === activeKey ? "active" : ""}
            aria-pressed={section.key === activeKey}
            onClick={() => {
              setActiveKey(section.key);
              setMessage("");
            }}
          >
            {section.label}
          </button>
        ))}
      </nav>
      <div className="cms-content-panel">
        <div className="cms-panel-heading">
          <h2>
            {selectedSection?.label}
            {activeKey === "home" ? ` · ${selectedHomeSectionLabel}` : ""}
          </h2>
          <button
            type="button"
            className="button button-primary"
            onClick={saveContent}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save and publish"}
          </button>
        </div>
        {message && (
          <p className="cms-save-message" role="status">
            {message}
          </p>
        )}
        {activeKey === "home" && selectedHomeSection ? (
          <>
            <nav className="cms-tabs cms-home-tabs" aria-label="Home content titles">
              {homeSectionKeys.map((key) => (
                <button
                  type="button"
                  key={key}
                  className={key === selectedHomeSection ? "active" : ""}
                  aria-pressed={key === selectedHomeSection}
                  onClick={() => {
                    setActiveHomeSection(key);
                    setMessage("");
                  }}
                >
                  {homeSectionLabels[key] ?? labelFor(key)}
                </button>
              ))}
            </nav>
            <CmsField
              label={selectedHomeSectionLabel}
              value={getAtPath(homeContent, [selectedHomeSection]) ?? null}
              path={[selectedHomeSection]}
              defaults={getAtPath(initialContent.home, [selectedHomeSection]) ?? null}
              onChange={updateContent}
            />
          </>
        ) : (
          <CmsField
            label={selectedSection?.label ?? "Content"}
            value={content[activeKey]}
            path={[]}
            defaults={initialContent[activeKey]}
            onChange={updateContent}
          />
        )}
      </div>
    </section>
  );
}
