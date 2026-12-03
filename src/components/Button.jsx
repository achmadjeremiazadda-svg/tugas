import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Button({ to, href, children, variant='primary', icon=true, className='', ...props }) {
  const classes = `button button-${variant} ${className}`
  const content = <>{children}{icon && <ArrowRight size={17} />}</>
  if (to) return <Link className={classes} to={to} {...props}>{content}</Link>
  if (href) return <a className={classes} href={href} {...props}>{content}</a>
  return <button className={classes} {...props}>{content}</button>
}
