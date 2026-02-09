import { useState } from 'react'

const Logo = () => (
  <div className="text-center mb-6">
    <span className="text-brand-red text-sm font-semibold tracking-wider">DESTRAVE SEU</span>
    <h1 className="text-2xl md:text-3xl font-extrabold text-brand-dark tracking-tight">POTENCIAL</h1>
  </div>
)

const ProgressBar = ({ progress }) => (
  <div className="w-full max-w-md mx-auto mb-8">
    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
      <div 
        className="h-full bg-brand-red transition-all duration-500 ease-out rounded-full"
        style={{ width: `${progress}%` }}
      />
    </div>
  </div>
)

const OptionButton = ({ children, onClick, icon }) => (
  <button 
    onClick={onClick}
    className="option-button w-full bg-gray-100 hover:bg-gray-50 border border-gray-200 rounded-xl p-4 md:p-5 flex items-center justify-between text-left mb-3"
  >
    <span className="text-gray-800 font-medium text-sm md:text-base flex-1">{children}</span>
    {icon && <span className="text-2xl ml-3">{icon}</span>}
  </button>
)

const ContinueButton = ({ onClick, children = "Continuar" }) => (
  <button 
    onClick={onClick}
    className="cta-button w-full bg-brand-red hover:bg-red-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg"
  >
    {children}
  </button>
)

const CTAButton = ({ onClick, children, variant = "red" }) => (
  <button 
    onClick={onClick}
    className={`cta-button w-full font-bold py-4 px-8 rounded-full text-lg shadow-lg ${
      variant === "red" 
        ? "bg-brand-red hover:bg-red-600 text-white" 
        : "bg-black hover:bg-gray-800 text-white"
    }`}
  >
    {children}
  </button>
)

const Screen1Welcome = ({ onNext }) => (
  <div className="fade-in flex flex-col items-center justify-center min-h-[70vh] px-4">
    <img 
      src="https://cdn.xquiz.co/images/a80860aa-7f20-4d20-ac38-eae6cdc5b2da" 
      alt="Logo" 
      className="w-48 md:w-64 mb-8"
    />
    <img 
      src="https://cdn.xquiz.co/images/2e5d7e54-4502-4223-a97e-d8833d4e359f" 
      alt="Destrave Seu Potencial" 
      className="w-64 md:w-80 mb-12 rounded-lg shadow-lg"
    />
    <div className="w-full max-w-sm">
      <ContinueButton onClick={onNext} />
    </div>
  </div>
)

const Screen2Question = ({ onSelect }) => (
  <div className="fade-in px-4">
    <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8 leading-tight">
      O que você acredita que determina se você está ou não progredindo na direção certa?
    </h2>
    <div className="max-w-md mx-auto">
      <OptionButton onClick={() => onSelect('disciplina')} icon="▪️">Disciplina</OptionButton>
      <OptionButton onClick={() => onSelect('equilibrio')} icon="▪️">Equilíbrio</OptionButton>
      <OptionButton onClick={() => onSelect('consistencia')} icon="▪️">Consistência</OptionButton>
      <OptionButton onClick={() => onSelect('todas')} icon="▪️">As três opções</OptionButton>
    </div>
  </div>
)

const Screen3Aligned = ({ onSelect }) => (
  <div className="fade-in px-4">
    <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8 leading-tight">
      Você sente que seus objetivos de vida atuais estão alinhados com quem você quer ser no futuro?
    </h2>
    <div className="max-w-md mx-auto">
      <OptionButton onClick={() => onSelect('sim')} icon="👍">Sim, estão alinhados.</OptionButton>
      <OptionButton onClick={() => onSelect('nao')} icon="👎">Não, não estão</OptionButton>
    </div>
  </div>
)

const Screen4Priority = ({ onSelect }) => (
  <div className="fade-in px-4">
    <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8 leading-tight">
      Se você tivesse que escolher, o que você gostaria de melhorar primeiro?
    </h2>
    <div className="max-w-md mx-auto">
      <OptionButton onClick={() => onSelect('profissional')} icon="🕝">Vida Profissional</OptionButton>
      <OptionButton onClick={() => onSelect('pessoal')} icon="🕒">Vida Pessoal</OptionButton>
      <OptionButton onClick={() => onSelect('financeira')} icon="💰">Vida Financeira</OptionButton>
    </div>
  </div>
)

const Screen5Goal = ({ onSelect }) => (
  <div className="fade-in px-4">
    <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8 leading-tight">
      E qual é seu maior objetivo hoje?
    </h2>
    <div className="max-w-md mx-auto">
      <OptionButton onClick={() => onSelect('crescer')} icon="▪️">Quero crescer na minha vida profissional e financeira.</OptionButton>
      <OptionButton onClick={() => onSelect('equilibrio')} icon="▪️">Quero me reconectar comigo e retomar meu equilíbrio.</OptionButton>
      <OptionButton onClick={() => onSelect('disciplina')} icon="▪️">Quero ter mais disciplina e prazer na minha rotina diária.</OptionButton>
      <OptionButton onClick={() => onSelect('procrastinacao')} icon="▪️">Quero acabar com o ciclo de procrastinação na minha vida</OptionButton>
    </div>
  </div>
)

const Screen6Challenge = ({ onSelect }) => (
  <div className="fade-in px-4">
    <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8 leading-tight">
      Um desafio completo te ajudando a fazer todas as opções anteriores te ajudaria?
    </h2>
    <div className="max-w-md mx-auto">
      <OptionButton onClick={() => onSelect('sim')} icon="🎯"><strong>Sim</strong>, com toda certeza</OptionButton>
      <OptionButton onClick={() => onSelect('talvez')} icon="📈"><strong>Talvez</strong>, quero conhecer</OptionButton>
      <OptionButton onClick={() => onSelect('nao')} icon="❌">Não, não tenho interesse</OptionButton>
    </div>
  </div>
)

const Screen7Intermediate = ({ onNext }) => (
  <div className="fade-in px-4">
    <div className="max-w-md mx-auto text-center">
      <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
          Ótimo! Vou te apresentar algo que pode transformar sua vida.
        </h2>
        <p className="text-gray-600 mb-6">
          Um desafio de 21 dias criado especialmente para quem quer destravar seu potencial e alcançar resultados extraordinários.
        </p>
      </div>
      <ContinueButton onClick={onNext}>Quero conhecer</ContinueButton>
    </div>
  </div>
)

const Screen8Commitment = ({ onSelect }) => (
  <div className="fade-in px-4">
    <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8 leading-tight">
      Você está disposto a dedicar 21 dias para transformar sua vida?
    </h2>
    <div className="max-w-md mx-auto">
      <OptionButton onClick={() => onSelect('sim')} icon="🥇">Sim, eu topo!</OptionButton>
      <OptionButton onClick={() => onSelect('naosei')} icon="🥈">Não sei ainda</OptionButton>
    </div>
  </div>
)

const Screen9Bonus = ({ onSelect }) => (
  <div className="fade-in px-4">
    <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8 leading-tight">
      Se eu te entregasse um desafio completo + vários bônus para te ajudar nesse processo, você aceitaria?
    </h2>
    <div className="max-w-md mx-auto">
      <OptionButton onClick={() => onSelect('sim')} icon="👍">Aceitaria</OptionButton>
      <OptionButton onClick={() => onSelect('nao')} icon="👎">Não aceitaria</OptionButton>
    </div>
  </div>
)

const TestimonialCard = ({ text, emoji }) => (
  <div className="testimonial-card bg-white rounded-xl p-4 mb-4 shadow-sm border border-gray-100">
    <p className="text-gray-700 text-sm leading-relaxed">{text} {emoji}</p>
  </div>
)

const Screen10Testimonials = ({ onNext }) => (
  <div className="fade-in px-4">
    <h2 className="text-xl font-bold text-center text-gray-900 mb-6">
      Depoimentos do desafio:
    </h2>
    <div className="max-w-md mx-auto max-h-[50vh] overflow-y-auto mb-6">
      <TestimonialCard 
        text="No começo não coloquei muita fé que daria certo confesso, mas estou no dia 20 do desafio e faz duas semanas que não falho um treino na academia que eu não ia há ANOS, estou há 19 dias na dieta, perdi 1,8 kg e estou deslumbrada com os resultados, agora é continuar até alcançar o objetivo!"
      />
      <TestimonialCard 
        text="Aqui em casa fizemos eu e meu marido e a aula sobre valores explodiu nossa mente porque nossos valores são muito diferentes e isso dava muita briga, o relacionamento com dinheiro também dava briga agora alinhamos isso e nosso relacionamento melhorou 1000%!"
        emoji="🙏"
      />
      <TestimonialCard 
        text="Quando eu fiz o desafio minha empresa estava com o faturamento travado chefe, eu não tinha mais tempo pra nada e parece que quanto mais eu trabalhava menos resultado eu tinha, mas quando eu fiz o desafio tudo mudou, vi que eu era a maior trava da minha empresa e o jogo virou total! No primeiro mês aumentamos o faturamento em 20% e esse mês vamos chegar em 30% com a mesma equipe, o que mudou na empresa foi eu."
      />
      <TestimonialCard 
        text="O desafio foi um divisor de águas, entrei acho que um mês depois de ser demitida de um trabalho que eu amava! Fiquei totalmente sem chão e perdida, fiz os 21 dias sem falhar e hoje tenho meu próprio negócio de doces para eventos e estou ganhando o mesmo valor com mais tempo de ficar com minha família."
      />
    </div>
    <div className="max-w-md mx-auto">
      <ContinueButton onClick={onNext} />
    </div>
  </div>
)

const BonusItem = ({ image, title, description }) => (
  <div className="flex items-center bg-gray-100 rounded-xl p-4 mb-3">
    <div className="w-20 h-16 bg-gray-800 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
      <span className="text-white text-xs text-center px-1">{image}</span>
    </div>
    <div>
      <h4 className="font-bold text-gray-900 text-sm">{title}</h4>
      <p className="text-gray-600 text-xs">{description}</p>
    </div>
  </div>
)

const Screen11Final = () => {
  const handleCTA = () => {
    window.location.href = 'seu-link'
  }

  return (
    <div className="fade-in px-4 pb-12">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Agora a decisão é sua...</h2>
          <p className="text-gray-600 text-sm">Veja tudo que você receberá:</p>
        </div>

        <BonusItem 
          image="📚"
          title="Desafio completo de 21 dias"
          description="para destravar sua vida pessoal, profissional e financeira."
        />
        <BonusItem 
          image="📋"
          title="Manual passo a passo"
          description="para você definir e alcançar suas metas."
        />
        <BonusItem 
          image="🎥"
          title="Workshop O Poder da Autodisciplina"
          description="como ter consistência nas suas ações."
        />
        <BonusItem 
          image="💰"
          title="Guia prático de organização financeira"
          description="Para imprimir ou ter online."
        />
        <BonusItem 
          image="✅"
          title="Checklist de metas diárias"
          description="Para imprimir ou ter online."
        />
        <BonusItem 
          image="🎯"
          title="Masterclass Resgate Sua Identidade"
          description="como se reconectar com você."
        />

        <div className="text-center my-8">
          <p className="text-gray-700 font-medium mb-2">Você irá:</p>
          <p className="text-gray-600 text-sm">Planejar da maneira certa, Executar da maneira certa e realizar suas metas e objetivos.</p>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 mb-8 text-center">
          <h3 className="text-brand-red font-bold text-lg mb-2">OFERTA RELÂMPAGO</h3>
          <p className="text-gray-700 text-sm">
            Se você <strong>finalizar sua inscrição</strong> nos próximos <strong>15 minutos</strong>, você ainda vai ganhar mais <strong>2 super bônus</strong>:
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg mb-6 text-center">
          <p className="text-sm text-gray-500 mb-1">Treinamento</p>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Rotina Produtiva</h3>
          <p className="text-gray-600 text-sm">Como produzir <strong>mais resultados</strong> em muito <strong>menos tempo</strong>.</p>
        </div>

        <div className="text-center text-3xl mb-6">≫</div>

        <div className="bg-brand-dark rounded-xl p-6 mb-6 text-center">
          <span className="text-brand-red text-sm font-semibold">DESTRAVE SEU</span>
          <h3 className="text-white text-2xl font-extrabold">POTENCIAL</h3>
        </div>

        <div className="text-center mb-6">
          <p className="text-gray-600 mb-2">Condição especial somente para os nossos seguidores:</p>
          <p className="text-gray-500 mb-2">De <span className="line-through">R$ 234,00</span> por apenas:</p>
          <div className="bg-brand-red text-white py-3 px-6 rounded-lg inline-block mb-2">
            <span className="text-2xl font-bold">12x de R$ 5,16</span>
          </div>
          <p className="text-gray-600">ou R$ 49,90 à vista</p>
        </div>

        <div className="mb-8">
          <CTAButton onClick={handleCTA}>Garantir meu acesso</CTAButton>
        </div>

        <div className="bg-gray-100 rounded-xl p-6 mb-8 text-center">
          <div className="text-4xl mb-2">🔒</div>
          <h4 className="text-brand-red font-bold mb-2">GARANTIA TOTAL!</h4>
          <p className="text-gray-600 text-sm">
            Teste o desafio por 7 dias. Se nesse período você achar que o desafio não é para você, <strong>devolvemos 100% do seu dinheiro</strong> de volta.
          </p>
        </div>

        <div className="text-center text-3xl mb-6">≫</div>

        <div className="bg-brand-dark rounded-xl p-6 mb-6 text-center">
          <span className="text-brand-red text-sm font-semibold">DESTRAVE SEU</span>
          <h3 className="text-white text-2xl font-extrabold">POTENCIAL</h3>
        </div>

        <div className="text-center mb-6">
          <p className="text-gray-600 mb-2">Condição especial somente para os nossos seguidores:</p>
          <p className="text-gray-500 mb-2">De <span className="line-through">R$ 234,00</span> por apenas:</p>
          <div className="bg-brand-red text-white py-3 px-6 rounded-lg inline-block mb-2">
            <span className="text-2xl font-bold">12x de R$ 5,16</span>
          </div>
          <p className="text-gray-600">ou R$ 49,90 à vista</p>
        </div>

        <CTAButton onClick={handleCTA} variant="black">Acessar o desafio!</CTAButton>
      </div>
    </div>
  )
}

function App() {
  const [currentScreen, setCurrentScreen] = useState(0)
  const [answers, setAnswers] = useState({})

  const totalScreens = 11
  const progress = Math.min(((currentScreen) / (totalScreens - 1)) * 100, 100)

  const handleNext = () => {
    setCurrentScreen(prev => prev + 1)
  }

  const handleSelect = (key) => (value) => {
    setAnswers(prev => ({ ...prev, [key]: value }))
    handleNext()
  }

  const screens = [
    <Screen1Welcome key={0} onNext={handleNext} />,
    <Screen2Question key={1} onSelect={handleSelect('q1')} />,
    <Screen3Aligned key={2} onSelect={handleSelect('q2')} />,
    <Screen4Priority key={3} onSelect={handleSelect('q3')} />,
    <Screen5Goal key={4} onSelect={handleSelect('q4')} />,
    <Screen6Challenge key={5} onSelect={handleSelect('q5')} />,
    <Screen7Intermediate key={6} onNext={handleNext} />,
    <Screen8Commitment key={7} onSelect={handleSelect('q6')} />,
    <Screen9Bonus key={8} onSelect={handleSelect('q7')} />,
    <Screen10Testimonials key={9} onNext={handleNext} />,
    <Screen11Final key={10} />,
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto">
        <Logo />
        {currentScreen > 0 && currentScreen < totalScreens && (
          <ProgressBar progress={progress} />
        )}
        {screens[currentScreen]}
      </div>
    </div>
  )
}

export default App
