import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

// Gebruik deze in plaats van die van next/link en next/navigation: ze houden rekening met de taal
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing)
