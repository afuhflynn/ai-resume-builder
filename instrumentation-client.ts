import posthog from 'posthog-js'

posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
  api_host: '/ingest',
  ui_host: 'https://us.posthog.com',
  defaults: '2025-05-24',
  capture_exceptions: true,
  // Disable automatic web vitals that causes "Ignoring metric with value >= 900000" spam in dev/Turbopack
  capture_performance: false,
  debug: process.env.NODE_ENV === 'development',
})
