"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  CalendarDays,
  ExternalLink,
  FileBadge,
  GraduationCap,
  X,
} from "lucide-react";
import type { Credential, CredentialCategory } from "@/data/credentials";

const tabs: { category: CredentialCategory; label: string }[] = [
  { category: "certification", label: "Certifications" },
  { category: "badge", label: "Badges" },
  { category: "achievement", label: "Achievements" },
];

const categoryLabels: Record<CredentialCategory, string> = {
  certification: "Certification",
  badge: "Digital badge",
  achievement: "Milestone",
};

const categoryIcons = {
  certification: FileBadge,
  badge: BadgeCheck,
  achievement: Award,
};

function CredentialArtwork({
  credential,
  large = false,
}: {
  credential: Credential;
  large?: boolean;
}) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const Icon = categoryIcons[credential.category];
  const initials = credential.issuer
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  if (credential.imageUrl && !imageUnavailable) {
    return (
      <div className={large ? "credential-art credential-art--large" : "credential-art"}>
        <img
          src={credential.imageUrl}
          alt={`${credential.title} credential artwork`}
          loading="lazy"
          onError={() => setImageUnavailable(true)}
        />
      </div>
    );
  }

  return (
    <div className={large ? "credential-art credential-art--large credential-art--fallback" : "credential-art credential-art--fallback"}>
      <span className="credential-art__orbit" aria-hidden="true" />
      <span className="credential-art__initials" aria-hidden="true">{initials || <Icon size={28} />}</span>
      <span className="credential-art__type" aria-hidden="true"><Icon size={15} /></span>
      <span className="credential-art__issuer">{credential.issuer}</span>
    </div>
  );
}

function CredentialCard({
  credential,
  onPreview,
}: {
  credential: Credential;
  onPreview: (credential: Credential) => void;
}) {
  return (
    <article className="credential-card">
      <CredentialArtwork credential={credential} />
      <div className="credential-card__body">
        <div className="credential-card__meta">
          <span>{categoryLabels[credential.category]}</span>
          {credential.issueDate && <span>{credential.issueDate}</span>}
        </div>
        <h2>{credential.title}</h2>
        <p className="credential-card__issuer"><Building2 size={15} /> {credential.issuer}</p>
        {credential.description && <p className="credential-card__description">{credential.description}</p>}
        <dl className="credential-details">
          {credential.issueDate && (
            <div><dt>Issued</dt><dd>{credential.issueDate}</dd></div>
          )}
          {credential.expirationDate && (
            <div><dt>Expires</dt><dd>{credential.expirationDate}</dd></div>
          )}
          {credential.credentialId && (
            <div className="credential-details__id"><dt>Credential ID</dt><dd>{credential.credentialId}</dd></div>
          )}
        </dl>
        <div className="credential-card__actions">
          <button type="button" onClick={() => onPreview(credential)}>
            View details <ArrowUpRight size={14} />
          </button>
          {credential.verificationUrl && (
            <a href={credential.verificationUrl} target="_blank" rel="noreferrer">
              Verify <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function CredentialPreview({
  credential,
  onClose,
}: {
  credential: Credential | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (credential && !dialog.open) dialog.showModal();
    if (!credential && dialog.open) dialog.close();
  }, [credential]);

  return (
    <dialog
      className="credential-preview"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      aria-labelledby="credential-preview-title"
    >
      {credential && (
        <div className="credential-preview__content">
          <button className="credential-preview__close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close preview">
            <X size={19} />
          </button>
          <CredentialArtwork credential={credential} large />
          <p className="eyebrow"><span className="eyebrow-line" /> {categoryLabels[credential.category]}</p>
          <h2 id="credential-preview-title">{credential.title}</h2>
          <p className="credential-preview__issuer"><Building2 size={16} /> {credential.issuer}</p>
          {credential.description && <p className="credential-preview__description">{credential.description}</p>}
          <dl className="credential-details credential-details--preview">
            {credential.issueDate && <div><dt><CalendarDays size={13} /> Issued</dt><dd>{credential.issueDate}</dd></div>}
            {credential.expirationDate && <div><dt><CalendarDays size={13} /> Expires</dt><dd>{credential.expirationDate}</dd></div>}
            {credential.credentialId && <div><dt>Credential ID</dt><dd>{credential.credentialId}</dd></div>}
          </dl>
          {credential.verificationUrl && (
            <a className="credential-preview__verify" href={credential.verificationUrl} target="_blank" rel="noreferrer">
              Verify credential <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}

export default function CredentialsExplorer({ records }: { records: Credential[] }) {
  const [activeCategory, setActiveCategory] = useState<CredentialCategory>("certification");
  const [previewCredential, setPreviewCredential] = useState<Credential | null>(null);
  const counts: Record<CredentialCategory, number> = {
    certification: records.filter((record) => record.category === "certification").length,
    badge: records.filter((record) => record.category === "badge").length,
    achievement: records.filter((record) => record.category === "achievement").length,
  };
  const activeRecords = records.filter((record) => record.category === activeCategory);
  const Icon = categoryIcons[activeCategory];

  return (
    <>
      <section className="credentials-hero section-shell">
        <div className="credentials-hero__copy">
          <p className="eyebrow"><span className="eyebrow-line" /> LEARNING / PRACTICE / GROWTH</p>
          <h1>Credentials &<br /><em>recognition.</em></h1>
          <p className="credentials-intro">
            A collection of my professional certifications, digital badges, and milestones that represent my continuous learning and development.
          </p>
          <a className="credentials-link" href="https://www.linkedin.com/in/syed-muhammad-in/details/certifications/" target="_blank" rel="noreferrer">
            View LinkedIn certifications <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="credentials-hero__art" aria-hidden="true">
          <span className="credentials-art__orbit credentials-art__orbit--one" />
          <span className="credentials-art__orbit credentials-art__orbit--two" />
          <div className="credentials-art__seal"><GraduationCap size={43} strokeWidth={1.2} /></div>
          <span className="credentials-art__caption">THE WORK BEHIND THE WORK</span>
        </div>
        <div className="credentials-hero__bottom">
          <span>PROOF OF PRACTICE / 2026</span>
          <a href="#credentials-list">EXPLORE CREDENTIALS ↓</a>
        </div>
      </section>

      <section className="credentials-overview section-shell" aria-label="Credentials overview">
        {tabs.map((tab, index) => {
          const OverviewIcon = categoryIcons[tab.category];
          return (
            <div className="credentials-stat" key={tab.category}>
              <span className="credentials-stat__index">0{index + 1}</span>
              <OverviewIcon size={17} aria-hidden="true" />
              <span className="credentials-stat__count">{counts[tab.category]}</span>
              <span className="credentials-stat__label">{tab.label}</span>
            </div>
          );
        })}
      </section>

      <section className="credentials-content section-shell" id="credentials-list">
        <div className="section-heading">
          <span>THE RECORD</span>
          <span>LEARNING, APPLIED</span>
        </div>
        <div className="credentials-tabs" role="tablist" aria-label="Credential categories">
          {tabs.map((tab) => (
            <button
              key={tab.category}
              id={`tab-${tab.category}`}
              className={activeCategory === tab.category ? "credentials-tab credentials-tab--active" : "credentials-tab"}
              type="button"
              role="tab"
              aria-selected={activeCategory === tab.category}
              aria-controls="credentials-panel"
              onClick={() => setActiveCategory(tab.category)}
            >
              {tab.label}<span>{counts[tab.category]}</span>
            </button>
          ))}
        </div>
        <div
          className="credentials-panel"
          id="credentials-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          key={activeCategory}
        >
          {activeRecords.length ? (
            <div className="credential-grid">
              {activeRecords.map((credential) => (
                <CredentialCard key={credential.id} credential={credential} onPreview={setPreviewCredential} />
              ))}
            </div>
          ) : (
            <div className="credentials-empty">
              <Icon size={24} aria-hidden="true" />
              <h2>No {tabs.find((tab) => tab.category === activeCategory)?.label.toLowerCase()} added yet.</h2>
              <p>Only personally supplied or verified records belong here. New LinkedIn certifications can be imported from the official account data archive.</p>
              {activeCategory === "certification" && (
                <a href="https://www.linkedin.com/help/linkedin/answer/a1339364" target="_blank" rel="noreferrer">
                  LinkedIn data export instructions <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      </section>
      <CredentialPreview credential={previewCredential} onClose={() => setPreviewCredential(null)} />
    </>
  );
}
