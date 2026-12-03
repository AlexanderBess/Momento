export interface NavLink {
  label: string
  to: string
  /** Short helper line, shown e.g. under service names in the header dropdown. */
  description?: string
}

/** A direct header link with an optional adjacent disclosure for its child links. */
export interface NavItem extends NavLink {
  children?: NavLink[]
}

export interface NavGroup {
  title: string
  links: NavLink[]
}
