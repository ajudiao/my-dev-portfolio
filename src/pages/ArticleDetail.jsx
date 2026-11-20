import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { Calendar, User, Clock, ArrowLeft, Share2 } from 'lucide-react'
import hooks from '../assets/hooks.webp'
import tailwind from '../assets/tailwind.jpeg'
import segurancaDeApiPraticas from '../assets/seguranca-de-api-praticas.webp'

function ArticleDetail() {
  const { id } = useParams()

  const blogPosts = [
    {
      id: 1,
      title: 'React Hooks: State e Effects',
      excerpt: 'Entenda como usar React Hooks para gerenciar estado e efeitos em seus componentes.',
      date: '12 de Dezembro, 2024',
      category: 'Front-end',
      author: 'André Judião',
      image: hooks,
      readTime: '10 min',
      content: `
        <h2>Entendendo React Hooks</h2>
        <p>React Hooks são funções que permitem você "conectar" aos recursos do React. Eles foram introduzidos no React 16.8 e revolucionaram a forma como escrevemos componentes.</p>

        <h3>useState Hook</h3>
        <p>O hook useState permite adicionar estado a componentes funcionais. É a forma mais simples de gerenciar estado em React.</p>

        <h3>useEffect Hook</h3>
        <p>O hook useEffect permite executar efeitos colaterais em componentes funcionais. Use-o para buscar dados, inscrever-se a um serviço ou atualizar o DOM manualmente.</p>

        <h3>Outros Hooks Importantes</h3>
        <ul>
          <li>useContext - Para acessar contexto sem envolvimento</li>
          <li>useReducer - Para gerenciar estado complexo</li>
          <li>useCallback - Para memorizar callbacks</li>
          <li>useMemo - Para memorizar valores computados</li>
          <li>useRef - Para acessar o DOM diretamente</li>
        </ul>

        <h3>Conclusão</h3>
        <p>React Hooks simplificam o desenvolvimento de componentes React e tornam o código mais legível e reutilizável.</p>
      `,
    },
    {
      id: 2,
      title: 'Design Responsivo com Tailwind CSS',
      excerpt: 'Dicas e truques para criar layouts responsivos e elegantes com Tailwind CSS.',
      date: '8 de Dezembro, 2024',
      category: 'Front-end',
      author: 'André Judião',
      image: tailwind,
      readTime: '6 min',
      content: `
        <h2>Tailwind CSS para Design Responsivo</h2>
        <p>Tailwind CSS é um framework CSS utilitário que permite criar designs responsivos rapidamente sem sair do seu HTML.</p>

        <h3>Mobile-First Approach</h3>
        <p>Tailwind segue a abordagem mobile-first, o que significa que você começa a estilizar para dispositivos móveis e depois adiciona estilos para telas maiores.</p>

        <h3>Breakpoints</h3>
        <p>Os breakpoints padrão do Tailwind são: sm (640px), md (768px), lg (1024px), xl (1280px) e 2xl (1536px).</p>

        <h3>Benefícios</h3>
        <ul>
          <li>Desenvolvimento rápido</li>
          <li>Tamanho de arquivo pequeno</li>
          <li>Facilmente customizável</li>
          <li>Comunidade ativa</li>
          <li>Documentação excelente</li>
        </ul>

        <h3>Conclusão</h3>
        <p>Tailwind CSS é uma ferramenta poderosa para criar designs responsivos e modernos com facilidade.</p>
      `,
    },
    {
      id: 3,
      title: 'Segurança em APIs RESTful',
      excerpt: 'Implemente autenticação JWT e outras práticas de segurança em suas APIs.',
      date: '5 de Dezembro, 2024',
      category: 'Back-end',
      author: 'André Judião',
      image: segurancaDeApiPraticas,
      readTime: '12 min',
      content: `
        <h2>Segurança em APIs RESTful</h2>
        <p>A segurança é crítica ao desenvolver APIs RESTful. Existem várias práticas e técnicas que você pode implementar para proteger seus dados.</p>

        <h3>Autenticação com JWT</h3>
        <p>JWT (JSON Web Tokens) é um padrão aberto que define uma forma compacta e autossuficiente de transmitir informações entre partes como um objeto JSON.</p>

        <h3>HTTPS/SSL</h3>
        <p>Sempre use HTTPS para criptografar dados em trânsito. SSL/TLS fornece uma camada de segurança entre cliente e servidor.</p>

        <h3>Rate Limiting</h3>
        <p>Implemente rate limiting para proteger suas APIs contra ataques de força bruta e abuso.</p>

        <h3>Validação de Entrada</h3>
        <ul>
          <li>Valide todos os dados de entrada</li>
          <li>Use whitelist sempre que possível</li>
          <li>Escape dados adequadamente</li>
          <li>Use prepared statements para consultas SQL</li>
        </ul>

        <h3>Conclusão</h3>
        <p>Implementar boas práticas de segurança é essencial para proteger seus usuários e dados.</p>
      `,
    },
    {
      id: 4,
      title: 'Microserviços: benefícios, desafios e quando usar',
      excerpt: 'Conheça os princípios dos microserviços e saiba como decidir se essa arquitetura faz sentido para o seu produto.',
      date: '20 de Novembro, 2026',
      category: 'Back-end',
      author: 'André Judião',
      image: segurancaDeApiPraticas,
      readTime: '8 min',
      content: `
        <h2>O que são microserviços?</h2>
        <p>Microserviços são uma forma de organizar uma aplicação como um conjunto de serviços pequenos e independentes. Cada serviço é responsável por uma capacidade do negócio, como catálogo, pagamentos ou entregas, e comunica-se com os restantes através de contratos bem definidos.</p>

        <h3>Microserviços ou monólito?</h3>
        <p>Num monólito, as funcionalidades são desenvolvidas e publicadas como uma única aplicação. Esta abordagem costuma ser mais simples para começar, testar e colocar no ar. Microserviços podem facilitar a evolução independente de partes do sistema, mas acrescentam trabalho de infraestrutura, comunicação e operação.</p>
        <p>Por isso, microserviços não são automaticamente melhores. Uma aplicação monolítica bem organizada pode ser a escolha certa durante muito tempo, especialmente quando a equipa e o produto ainda estão a descobrir os seus requisitos.</p>

        <h3>Vantagens e desafios</h3>
        <ul>
          <li>Permitem publicar e escalar serviços de forma independente.</li>
          <li>Facilitam a divisão de responsabilidades entre equipas.</li>
          <li>Introduzem falhas de rede, latência e novas necessidades de monitorização.</li>
          <li>Exigem atenção à consistência de dados, segurança e versionamento de contratos.</li>
          <li>Aumentam o custo operacional: cada serviço precisa de ser implementado, observado e mantido.</li>
        </ul>

        <h3>Como desenhar bons limites</h3>
        <p>Comece pelo domínio do negócio, não pela tecnologia. Agrupe comportamentos e dados que mudam juntos e defina responsabilidades claras. Evite criar um serviço para cada entidade da base de dados: isso aumenta a comunicação entre serviços sem necessariamente reduzir o acoplamento.</p>
        <p>Quando um serviço precisa dos dados de outro, exponha uma API ou publique eventos com contratos explícitos. Cada serviço deve ser dono dos seus dados; partilhar diretamente a mesma base de dados torna as mudanças mais arriscadas e os limites menos claros.</p>

        <h3>Comunicação e resiliência</h3>
        <p>Chamadas HTTP podem ser adequadas para operações que precisam de uma resposta imediata. Eventos assíncronos ajudam a propagar acontecimentos, como um pedido confirmado, sem obrigar todos os serviços a responder no mesmo instante. Em ambos os casos, considere timeouts, retries limitados, idempotência e formas de lidar com falhas parciais.</p>

        <h3>Observabilidade desde o início</h3>
        <p>Logs estruturados, métricas e rastreamento distribuído ajudam a perceber o percurso de uma operação entre serviços. Sem estes sinais, diagnosticar um erro que atravessa várias aplicações torna-se difícil. Automatize também testes de contrato e mantenha práticas consistentes de autenticação e autorização.</p>

        <h3>Quando faz sentido adotar?</h3>
        <p>Considere microserviços quando existirem necessidades concretas, como partes do produto com ritmos de escala muito diferentes, equipas que precisam de autonomia ou limites de domínio já compreendidos. Se a principal motivação for apenas usar uma tecnologia nova, um monólito modular pode oferecer separação interna com muito menos complexidade operacional.</p>

        <h3>Conclusão</h3>
        <p>Microserviços são uma ferramenta arquitetural, não um objetivo. Comece com limites claros, avalie os custos de operação e extraia serviços apenas quando houver uma necessidade real. Uma arquitetura simples que a equipa consegue manter é melhor do que uma arquitetura distribuída prematura.</p>
      `,
    },
  ]

  const post = blogPosts.find(p => p.id === parseInt(id))

  if (!post) {
    return (
      <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Artigo não encontrado</h1>
          <Link to="/blog" className="btn btn-primary">
            Voltar ao Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all duration-300 font-semibold"
          >
            <ArrowLeft size={18} />
            Voltar ao Blog
          </Link>
        </motion.div>

        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="mb-6 flex flex-wrap gap-3">
            <span className="tech-tag">{post.category}</span>
            <span className="text-sm text-gray-400 flex items-center gap-2">
              <Calendar size={16} />
              {post.date}
            </span>
            <span className="text-sm text-gray-400 flex items-center gap-2">
              <Clock size={16} />
              {post.readTime} de leitura
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 pb-8 border-b border-primary/20">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <User size={24} className="text-primary" />
            </div>
            <div>
              <p className="font-semibold text-white">{post.author}</p>
              <p className="text-sm text-gray-400">Desenvolvedor Web</p>
            </div>
          </div>
        </motion.div>

        {/* Article Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12 rounded-xl overflow-hidden"
        >
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-auto object-cover"
          />
        </motion.div>

        {/* Article Content */}
        <motion.article
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="prose prose-invert max-w-none mb-12"
        >
          <div
            className="prose-custom"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </motion.article>

        {/* Share Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-8 border-y border-primary/20 flex items-center gap-4"
        >
          <span className="font-semibold text-white">Compartilhar:</span>
          <button className="p-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors duration-300 text-primary">
            <Share2 size={20} />
          </button>
        </motion.div>

        {/* Related Articles */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h2 className="text-3xl font-bold mb-8">Artigos Relacionados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts
              .filter(p => p.id !== parseInt(id) && p.category === post.category)
              .slice(0, 2)
              .map(relatedPost => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="bg-dark-700/50 border border-primary/10 rounded-lg overflow-hidden hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="overflow-hidden h-48">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-primary uppercase font-semibold">
                      {relatedPost.category}
                    </span>
                    <h3 className="font-semibold text-white mt-2 group-hover:text-primary transition-colors duration-300">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-2">
                      {relatedPost.readTime} de leitura
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ArticleDetail
