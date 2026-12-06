'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

export const NotFound = () => {
  const router = useRouter()

  const styles = {
    page404: {
      padding: 'calc(var(--header-height) + 16px) 0 40px',
      background: '#fff',
      fontFamily: "'Arvo', serif",
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
    },
    bgImage: {
      backgroundImage: 'url(https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif)',
      height: '400px',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
    title: {
      fontSize: '80px',
      fontWeight: 'bold',
    },
    linkHome: {
      color: '#fff',
      padding: '10px 20px',
      background: '#7c3aed',
      margin: '10px',
      display: 'inline-block',
      textDecoration: 'none',
      borderRadius: '4px',
      border: 'none',
      transition: 'background 0.3s ease',
      cursor: 'pointer',
    },
    btnBack: {
      color: '#7c3aed',
      padding: '10px 20px',
      background: 'transparent',
      margin: '10px',
      display: 'inline-block',
      textDecoration: 'none',
      borderRadius: '4px',
      border: '1px solid #7c3aed',
      cursor: 'pointer',
      fontWeight: '500',
    },
    contentBox: {
      marginTop: '-50px',
    },
  }

  return (
    <section style={styles.page404}>
      <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
        <div className="flex flex-wrap -mx-3 [&>*]:px-3">
          <div className="w-full">
            <div className="w-full min-[576px]:w-10/12 min-[576px]:ml-[8.333333333333332%] text-center">
              <div style={styles.bgImage}>
                <h1 style={styles.title}>404</h1>
              </div>

              <div style={styles.contentBox}>
                <h3 className="text-[calc(1.325rem+0.9vw)] min-[1200px]:text-[2rem] font-medium leading-[1.2] font-bold">
                  Look like you're lost
                </h3>
                <p className="text-white/60">The page you are looking for is not available!</p>

                <div className="flex justify-center mt-6">
                  <button onClick={() => router.back()} style={styles.btnBack}>
                    ← Go Back
                  </button>

                  <Link href="/" style={styles.linkHome}>
                    Go to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
