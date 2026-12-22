import LinkTo from '@storybook/addon-links/react'

export function Link(props: {
  children: React.ReactNode
  className?: string
  title?: string
  name?: string
}): React.JSX.Element {
  const {className, title, name, children} = props

  return (
    <LinkTo
      title={title}
      name={name}
      // @ts-expect-error - this is supported, but the types won't tell you
      className={className}
    >
      {children}
    </LinkTo>
  )
}
