import { Link, useParams, useNavigate } from 'react-router-dom'
import SEOHead from './SEOHead'
import { getArticleBySlug, getArticleTitleBySlug } from '../data/guideArticles'
import { splitSourceText } from '../utils/explanationFormat'
import './ArticleContent.css'

function ArticleContent() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <div className="article-content-page">
        <SEOHead 
          title="找不到文章"
          description="您要找的文章不存在或已被移除。"
          path={`/guide/${slug}`}
          noIndex={true}
        />
        <div className="article-error">
          <p>找不到此文章</p>
          <Link to="/guide">返回考照百科中心</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="article-content-page">
      <SEOHead 
        title={article.title}
        description={article.excerpt}
        path={`/guide/${slug}`}
        article={{ modifiedTime: '2026-02-01' }}
      />
      <header className="article-header">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate('/guide')}
        >
          ← 返回考照百科中心
        </button>
        <h1>{article.title}</h1>
        <div className="article-meta">
          <span>最後更新日期：{article.lastUpdated}</span>
        </div>
      </header>

      <article className="article-body">
        {article.sections.map((section, idx) => (
          <section key={idx}>
            <h2>{section.h2}</h2>
            {section.subsections.map((sub, subIdx) => (
              <div key={subIdx} className="subsection">
                <h3>{sub.h3}</h3>
                {sub.content.map((para, pIdx) => {
                  const { body, source } = splitSourceText(para)
                  return (
                    <div key={pIdx} className="article-para">
                      {body ? <p>{body}</p> : null}
                      {source ? <p className="explanation-source">{source}</p> : null}
                    </div>
                  )
                })}
              </div>
            ))}
          </section>
        ))}

        <section className="related-reading">
          <h2>相關閱讀</h2>
          <ul>
            {article.relatedSlugs.map((relSlug) => (
              <li key={relSlug}>
                <Link to={`/guide/${relSlug}`}>{getArticleTitleBySlug(relSlug)}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="disclaimer">
          <h2>免責聲明</h2>
          <p>
            本站題庫與法規資訊僅供參考，實際以警察局最新公告為準。本平台所提供之法規、資格、流程、收入等資訊，實際規定以交通部公路局、警政署計程車駕駛人服務網及各地警察局、監理所最新公告為準。規定可能隨年度微調，請於報考前再次確認。
          </p>
        </section>
      </article>
    </div>
  )
}

export default ArticleContent
