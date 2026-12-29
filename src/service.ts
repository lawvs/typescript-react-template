/* oxlint-disable no-console */

const printBuildInfo = () => {
  if (import.meta.env.DEV) {
    return
  }
  console.group('Build info')
  console.log('Project:', import.meta.env.VITE_PROJECT_NAME)
  console.log(
    'Build date:',
    new Date(import.meta.env.BUILD_DATE).toLocaleString(),
  )
  console.log(
    'Environment:',
    import.meta.env.CI ? 'production(ci)' : 'production',
  )
  console.log('Version:', import.meta.env.VERSION)

  if (import.meta.env.CI) {
    console.log(
      'Coverage:',
      new URL('coverage/lcov-report/index.html', document.baseURI).href,
    )
    console.log('Bundle report:', new URL('report.html', document.baseURI).href)
  }
  console.groupEnd()
}

printBuildInfo()
