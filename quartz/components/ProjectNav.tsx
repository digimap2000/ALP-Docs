import { pathToRoot } from "../util/path"
import type { QuartzComponent, QuartzComponentProps } from "./types"

type NavLink = {
  label: string
  path: string
  match: string
  child?: boolean
}

const areaLinks: NavLink[] = [
  { label: "Areas", path: "areas/", match: "areas/index" },
  { label: "Robotics", path: "areas/robotics/", match: "areas/robotics/index", child: true },
  {
    label: "Workshop Robot",
    path: "areas/robotics/workshop-robot/",
    match: "areas/robotics/workshop-robot",
    child: true,
  },
]

const workLinks: NavLink[] = [
  { label: "Projects", path: "projects/", match: "projects" },
  { label: "Progress", path: "progress/", match: "progress" },
  { label: "Decisions", path: "decisions/", match: "decisions" },
  { label: "Architecture", path: "architecture/", match: "architecture" },
  { label: "Reference", path: "reference/", match: "reference" },
]

function isActive(slug: string, link: NavLink): boolean {
  if (link.label === "Workshop Robot") return slug.startsWith(link.match)
  return slug === link.match || slug.startsWith(`${link.match}/`)
}

function Navigation({ fileData }: QuartzComponentProps) {
  const root = pathToRoot(fileData.slug!)
  const slug = fileData.slug ?? ""

  const renderLinks = (links: NavLink[]) =>
    links.map((link) => (
      <a
        href={`${root}/${link.path}`}
        class={`project-nav-link${link.child ? " child" : ""}${isActive(slug, link) ? " active" : ""}`}
        aria-current={isActive(slug, link) ? "page" : undefined}
      >
        <span>{link.label}</span>
        {link.label === "Workshop Robot" && <i class="nav-status" title="Active" />}
      </a>
    ))

  return (
    <>
      <nav class="project-nav desktop-project-nav" aria-label="Project navigation">
        <div class="project-nav-group">
          <p>Areas</p>
          {renderLinks(areaLinks)}
        </div>
        <div class="project-nav-group">
          <p>Work</p>
          {renderLinks(workLinks)}
        </div>
      </nav>
      <details class="project-nav-mobile">
        <summary aria-label="Open navigation">Menu</summary>
        <nav class="project-nav-panel" aria-label="Mobile project navigation">
          <div class="project-nav-group">
            <p>Areas</p>
            {renderLinks(areaLinks)}
          </div>
          <div class="project-nav-group">
            <p>Work</p>
            {renderLinks(workLinks)}
          </div>
        </nav>
      </details>
    </>
  )
}

Navigation.displayName = "ProjectNav"

export default (() => Navigation) satisfies () => QuartzComponent
