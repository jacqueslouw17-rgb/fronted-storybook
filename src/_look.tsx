import * as React from "react";
import "./tokens.css";
import "./typography.css";

/* The screen pages' look (30 Nov) for every other Storybook view: Introduction, Brand, Principles, Governance, Inventory,
   Foundations, Templates, Flows overview. Same rules as src/_screensFlows.tsx: a mono eyebrow, a 28px
   title, a 14px muted lead, underlined text links, 14px-radius bordered panels on --ds tokens, mono uppercase section
   labels, hairline rows (name left, mono ID right), no pills in headers, no shadows; stacks under 1024px, phone-safe. */
export const LOOK_CSS = `
.lk{font-family:var(--ds-font-body);color:var(--ds-color-text);background:var(--ds-color-bg);min-height:100vh;box-sizing:border-box;padding:32px var(--ds-page-gutter,24px) 64px}
.lk *{box-sizing:border-box}
.lk-in{max-width:1120px;margin:0 auto}
.lk-eyebrow{font:500 12px/1.3 var(--ds-font-mono);color:var(--ds-color-text-muted);display:flex;gap:8px;flex-wrap:wrap}
.lk-h1{font:600 28px/1.2 var(--ds-font-heading,var(--ds-font-body));color:var(--ds-color-heading);margin:10px 0 6px}
.lk-lead{font-size:14px;line-height:1.55;color:var(--ds-color-text-muted);margin:0;max-width:720px}
.lk-links{display:flex;gap:16px;flex-wrap:wrap;margin-top:10px;font-size:13px}
.lk-a{color:var(--ds-color-heading);font-weight:500;text-decoration:underline;text-decoration-color:var(--ds-color-border);text-underline-offset:3px}
.lk-a:hover{text-decoration-color:currentColor}
.lk-sh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:40px 0 12px;font:600 10.5px/1.3 var(--ds-font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ds-color-text-muted)}
.lk-sub{font-size:13.5px;line-height:1.55;color:var(--ds-color-text-muted);margin:-6px 0 12px;max-width:720px}
.lk-panel{border:1px solid var(--ds-color-border);border-radius:14px;background:var(--ds-color-surface);overflow:hidden}
.lk-panel-pad{padding:6px 16px}
.lk-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-top:1px solid var(--ds-color-border);text-decoration:none;color:var(--ds-color-heading)}
.lk-row:first-child{border-top:0}
a.lk-row:hover,button.lk-row:hover{background:var(--ds-color-surface-sunken)}
button.lk-row{all:unset;box-sizing:border-box;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;padding:12px 16px;border-top:1px solid var(--ds-color-border);color:var(--ds-color-heading)}
.lk-row b{font:600 13.5px/1.35 var(--ds-font-body)}
.lk-row small{display:block;font:400 12.5px/1.45 var(--ds-font-body);color:var(--ds-color-text-muted);margin-top:2px}
.lk-row>span{flex:none;font:500 11.5px/1 var(--ds-font-mono);color:var(--ds-color-text-muted);font-variant-numeric:tabular-nums}
.lk-row:focus-visible,.lk-a:focus-visible,.lk-tab:focus-visible{outline:2px solid var(--ds-color-focus-ring);outline-offset:2px}
.lk-mono{font:500 12px/1.4 var(--ds-font-mono);color:var(--ds-color-text-muted)}
.lk-grid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:24px;align-items:start}
@media (max-width:1023px){.lk-grid{grid-template-columns:1fr}}
.lk-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
.lk-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:0;border:1px solid var(--ds-color-border);border-radius:14px;background:var(--ds-color-surface);overflow:hidden;margin-top:24px}
.lk-stat{padding:14px 16px;border-left:1px solid var(--ds-color-border);text-decoration:none}
.lk-stat:first-child{border-left:0}
.lk-stat b{display:block;font:600 22px/1.1 var(--ds-font-heading,var(--ds-font-body));color:var(--ds-color-heading);font-variant-numeric:tabular-nums}
.lk-stat span{font:500 11px/1.3 var(--ds-font-mono);color:var(--ds-color-text-muted)}
@media (max-width:639px){.lk-stat{border-left:0;border-top:1px solid var(--ds-color-border)}.lk-stat:first-child{border-top:0}}
.lk-tabs{display:flex;gap:3px;padding:6px;border-bottom:1px solid var(--ds-color-border);flex-wrap:wrap}
.lk-tab{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:9px;font:500 12.5px/1 var(--ds-font-body);color:var(--ds-color-text-muted)}
.lk-tab span{font-weight:600;opacity:.6}
.lk-tab[aria-selected="true"]{background:var(--ds-color-surface-sunken);color:var(--ds-color-heading)}
.lk-input{width:100%;font:inherit;font-size:14px;padding:10px 14px;border:1px solid var(--ds-color-border);border-radius:10px;background:var(--ds-color-surface);color:var(--ds-color-text)}
.lk-input:focus{outline:2px solid var(--ds-color-focus-ring);outline-offset:1px}
.lk-none{font-size:12.5px;line-height:1.45;color:var(--ds-color-text-muted);padding:12px 16px;margin:0}
`;

export const Look = () => <style>{LOOK_CSS}</style>;

/** The page frame every non-component view uses: eyebrow, title, lead, links, then the content */
export function LookPage({ eyebrow, title, lead, links, children }: { eyebrow: React.ReactNode[]; title: React.ReactNode; lead?: React.ReactNode; links?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="lk"><Look />
      <div className="lk-in">
        <div className="lk-eyebrow">{eyebrow.map((e, i) => <React.Fragment key={i}>{i > 0 && <span>·</span>}<span>{e}</span></React.Fragment>)}</div>
        <h1 className="lk-h1">{title}</h1>
        {lead && <p className="lk-lead">{lead}</p>}
        {links && <div className="lk-links">{links}</div>}
        {children}
      </div>
    </div>
  );
}

/** A section label in the guide's style, with an optional count on the right */
export const LookLabel = ({ children, n }: { children: React.ReactNode; n?: React.ReactNode }) => <div className="lk-sh"><span>{children}</span>{n !== undefined && <span>{n}</span>}</div>;
