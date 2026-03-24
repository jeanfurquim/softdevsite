'use client';

import { useState } from 'react';

const PRODUTOS_MOCK = [
  { id: 1, nome: "INFINITY 2.0 - Central de Vidro", codigo: "AA.56.0001", preco: 189.90, imagem: "https://instalesoft.com.br/imagens/produtos/CENTRAL%20DE%20VIDRO%20ELETRICO/LINHA%20INFINITY/INFINITY%202.0/AA.56.0001%20-%20INFINITY%202(1).0" },
  { id: 2, nome: "Capa AW52R", codigo: "AA.52.0003", preco: 45.00, imagem: "https://instalesoft.com.br/imagens/produtos/CAPA/AA.52.0003%20-%20AW52R.jpg" },
  { id: 3, nome: "Capa AW53", codigo: "AA.54.0001", preco: 42.00, imagem: "https://instalesoft.com.br/imagens/produtos/CAPA/AA.54.0001%20-%20AW53.jpg" },
  { id: 4, nome: "Módulo PW DUO", codigo: "AA.26.0011", preco: 115.00, imagem: "https://instalesoft.com.br/imagens/produtos/CAPA/AA.26.0011%20-%20PW%20DUO.jpg" }
];

export default function AreaExclusiva() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [logado, setLogado] = useState(false);
  const [carrinho, setCarrinho] = useState<any[]>([]);
  const [quantidades, setQuantidades] = useState<{ [key: number]: number }>({ 1: 1, 2: 1, 3: 1, 4: 1 });
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [statusPedido, setStatusPedido] = useState<'comprando' | 'finalizado'>('comprando');
  const [numeroPedido, setNumeroPedido] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usuario === 'SOFT REPRESENTANTE' && senha === 'soft123') setLogado(true);
  };

  const adicionarAoCarrinho = (produto: any) => {
    const qtd = quantidades[produto.id];
    setCarrinho(prev => {
      const existente = prev.find(i => i.id === produto.id);
      if (existente) return prev.map(i => i.id === produto.id ? { ...i, qtd: i.qtd + qtd } : i);
      return [...prev, { ...produto, qtd }];
    });
    setCarrinhoAberto(true);
  };

  const finalizarPedido = () => {
    setNumeroPedido(Math.floor(Math.random() * 90000 + 10000).toString());
    setStatusPedido('finalizado');
    setCarrinhoAberto(false);
  };

  const totalPedido = carrinho.reduce((acc, item) => acc + (item.preco * item.qtd), 0);

  // --- TELA DE LOGIN ---
  if (!logado) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-lighterGray2 p-4 font-sans">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-2xl border-t-4 border-orange">
          <h2 className="text-3xl font-extrabold text-orange italic text-center mb-6">SOFT</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="text" className="w-full rounded border border-lightGray p-3 text-black" placeholder="Usuário" onChange={(e) => setUsuario(e.target.value)} />
            <input type="password" className="w-full rounded border border-lightGray p-3 text-black" placeholder="Senha" onChange={(e) => setSenha(e.target.value)} />
            <button className="w-full rounded bg-orange py-3 font-bold text-white uppercase shadow-lg hover:brightness-110">Acessar Painel</button>
          </form>
        </div>
      </main>
    );
  }

  // --- TELA DE SUCESSO / STATUS ---
  if (statusPedido === 'finalizado') {
    return (
      <main className="min-h-screen bg-lighterGray2 p-8">
        <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden border border-lightGray">
          <div className="bg-darkGray p-6 text-white text-center">
            <div className="text-orange text-4xl mb-2">✓</div>
            <h1 className="text-2xl font-bold italic uppercase">Pedido em Análise</h1>
            <p className="text-lightGray uppercase text-[10px] tracking-[0.2em] mt-1">Protocolo: #{numeroPedido}</p>
          </div>
          <div className="p-8">
            <div className="mb-10">
              <div className="flex justify-between text-[10px] font-black text-darkGray mb-2 uppercase tracking-tighter">
                <span className="text-orange">Enviado</span>
                <span className="text-blue">Análise Técnica</span>
                <span className="opacity-30">Faturamento</span>
                <span className="opacity-30">Expedição</span>
              </div>
              <div className="w-full bg-lighterGray h-3 rounded-full overflow-hidden flex">
                <div className="bg-orange h-full w-1/4"></div>
                <div className="bg-blue h-full w-1/4 animate-pulse"></div>
              </div>
            </div>
            <div className="border-2 border-dashed border-lightGray p-6 rounded bg-white">
               <div className="flex justify-between items-center mb-6 border-b pb-4">
                  <span className="text-blue font-black italic">SOFT PEDIDOS</span>
                  <span className="text-[10px] text-gray uppercase font-bold">{new Date().toLocaleDateString()}</span>
               </div>
               {carrinho.map((item, i) => (
                 <div key={i} className="flex justify-between text-sm mb-2">
                   <span className="text-darkGray font-medium">{item.qtd}x {item.nome}</span>
                   <span className="font-bold">R$ {(item.preco * item.qtd).toFixed(2)}</span>
                 </div>
               ))}
               <div className="border-t mt-4 pt-4 flex justify-between items-center">
                  <span className="font-black text-darkGray">VALOR TOTAL</span>
                  <span className="text-2xl font-black text-orange">R$ {totalPedido.toFixed(2)}</span>
               </div>
            </div>
            <div className="mt-8 flex gap-4">
              <button onClick={() => window.print()} className="flex-1 bg-darkGray text-white py-3 rounded font-bold text-xs uppercase hover:bg-black transition-all">Imprimir Comprovante</button>
              <button onClick={() => { setStatusPedido('comprando'); setCarrinho([]); }} className="flex-1 border-2 border-orange text-orange py-3 rounded font-bold text-xs uppercase hover:bg-orange hover:text-white transition-all">Novo Pedido</button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // --- TELA PRINCIPAL DO E-COMMERCE ---
  return (
    <main className="min-h-screen bg-lighterGray2 text-darkGray relative font-sans">
      {/* NAVBAR COM DESTAQUE NO NOME */}
      <nav className="bg-darkGray p-4 text-white sticky top-0 z-50 flex justify-between items-center shadow-xl border-b border-orange/30">
        <div className="flex items-center gap-2">
           <span className="font-black text-orange text-2xl italic tracking-tighter">SOFT</span>
           <span className="hidden md:block text-[10px] font-bold text-lightGray border-l border-gray pl-2 tracking-widest uppercase">Portal do<br/>Representante</span>
        </div>

        <div className="flex items-center gap-8">
          {/* DESTAQUE DO NOME DO USUÁRIO */}
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-lightGray font-bold uppercase tracking-widest leading-none mb-1">Representante:</p>
            <p className="text-orange font-black text-sm uppercase tracking-wider leading-none">{usuario}</p>
          </div>

          <div className="flex items-center gap-4 border-l border-gray pl-6">
            <button onClick={() => setCarrinhoAberto(true)} className="relative hover:scale-110 transition-transform">
              <span className="text-2xl">🛒</span>
              {carrinho.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange text-white text-[10px] font-black px-1.5 rounded-full border-2 border-darkGray animate-bounce">
                  {carrinho.length}
                </span>
              )}
            </button>
            <button onClick={() => setLogado(false)} className="bg-orange px-4 py-1.5 rounded font-black text-[10px] uppercase shadow-md hover:brightness-110 transition-all">Sair</button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-8">
        <div className="mb-10 flex justify-between items-end">
           <div>
              <h1 className="text-3xl font-black text-darkGray uppercase tracking-tighter italic">Catálogo de Vendas</h1>
              <div className="h-1.5 w-20 bg-orange mt-1"></div>
           </div>
           <p className="text-[10px] font-bold text-gray uppercase tracking-widest">Curitiba, PR - 2026</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUTOS_MOCK.map((prod) => (
            <div key={prod.id} className="bg-white rounded-xl shadow-md border border-lightGray flex flex-col group overflow-hidden hover:border-orange/50 transition-all">
              <div className="h-52 p-6 flex items-center justify-center bg-white group-hover:p-4 transition-all">
                <img src={prod.imagem} alt={prod.nome} className="max-h-full object-contain" />
              </div>
              <div className="p-5 flex-grow border-t border-lighterGray bg-white">
                <span className="text-[10px] font-black text-blue tracking-tighter uppercase">{prod.codigo}</span>
                <h3 className="font-bold text-xs uppercase mt-1 h-8 leading-tight text-darkGray">{prod.nome}</h3>
                <p className="text-orange font-black text-2xl mt-3 tracking-tighter">R$ {prod.preco.toFixed(2)}</p>

                <div className="mt-5 flex gap-2">
                  <div className="flex border-2 border-lighterGray rounded-lg overflow-hidden bg-lighterGray2">
                    <button onClick={() => setQuantidades(p => ({...p, [prod.id]: Math.max(1, p[prod.id]-1)}))} className="px-3 hover:bg-orange hover:text-white transition-colors font-bold">-</button>
                    <span className="px-3 py-1 font-black text-sm flex items-center">{quantidades[prod.id]}</span>
                    <button onClick={() => setQuantidades(p => ({...p, [prod.id]: p[prod.id]+1}))} className="px-3 hover:bg-orange hover:text-white transition-colors font-bold">+</button>
                  </div>
                  <button onClick={() => adicionarAoCarrinho(prod)} className="flex-1 bg-blue text-white py-2 rounded-lg font-black text-[10px] uppercase shadow-md hover:bg-darkGray transition-all">Adicionar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CARRINHO LATERAL */}
      {carrinhoAberto && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-darkGray/60 backdrop-blur-sm" onClick={() => setCarrinhoAberto(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slideDown border-l-4 border-orange">
            <div className="p-6 bg-darkGray text-white flex justify-between items-center">
              <div>
                 <h2 className="font-black italic text-lg leading-none">RESUMO DO PEDIDO</h2>
                 <p className="text-[10px] text-orange font-bold uppercase tracking-widest mt-1">Representante: {usuario}</p>
              </div>
              <button onClick={() => setCarrinhoAberto(false)} className="bg-orange w-8 h-8 rounded-full font-black text-white hover:rotate-90 transition-transform">✕</button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-5">
              {carrinho.map((item, idx) => (
                <div key={idx} className="flex gap-4 border-b border-lighterGray pb-4 items-center">
                  <div className="w-16 h-16 bg-lighterGray2 rounded-lg p-2">
                     <img src={item.imagem} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-[11px] font-black text-darkGray uppercase leading-tight">{item.nome}</h4>
                    <p className="text-[10px] font-bold text-blue mt-1 uppercase">{item.qtd} unidades x R$ {item.preco.toFixed(2)}</p>
                  </div>
                  <p className="font-black text-darkGray text-sm italic whitespace-nowrap">R$ {(item.preco * item.qtd).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="p-8 bg-lighterGray2 border-t border-lightGray">
              <div className="flex justify-between items-center mb-6">
                <span className="font-black text-darkGray tracking-tighter uppercase">Total Geral</span>
                <span className="text-3xl font-black text-orange italic">R$ {totalPedido.toFixed(2)}</span>
              </div>
              <button onClick={finalizarPedido} className="w-full bg-orange text-white py-5 rounded-xl font-black uppercase shadow-xl hover:scale-[1.02] transition-transform text-sm tracking-widest">
                Enviar Pedido para Análise
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
