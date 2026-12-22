import { Helmet } from 'react-helmet-async'

const BASE_URL = 'https://taiwantaxiquiz.vercel.app'

function SEOHead({ 
  title, 
  description, 
  path = '', 
  noIndex = false,
  article = null 
}) {
  const fullTitle = title 
    ? `${title} - 計程車執業登記證題庫練習`
    : '計程車執業登記證題庫練習 - 2026 最新全台地理與法規模擬測驗'
  
  const fullDescription = description || 
    '2026 計程車執業登記證題庫練習，提供全台 22 縣市地理題庫與法規題庫、模擬測驗。包含計程車司機資格、職業駕照考取流程、執業登記證申請與收入分析等高品質文章。'
  
  const canonicalUrl = `${BASE_URL}${path}`
  const ogImageUrl = `${BASE_URL}/og-image.png`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <link rel="canonical" href={canonicalUrl} />
      
      <meta name="robots" content={noIndex ? 'noindex, follow' : 'index, follow'} />
      
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:type" content={article ? 'article' : 'website'} />
      
      {article && (
        <>
          <meta property="article:published_time" content={article.publishedTime} />
          <meta property="article:modified_time" content={article.modifiedTime} />
        </>
      )}
    </Helmet>
  )
}

export default SEOHead
