

"use client";

import { useRef, useState } from "react";
import Link from "next/link";

type SelectedFile = {
  id: number;
  file: File;
  preview: string;
};

export default function Referencias() {
  const [files, setFiles] = useState<SelectedFile[]>([]);
  const [finished, setFinished] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function addFiles(selected: FileList | null) {
    if (!selected) return;

    const allowed = Array.from(selected).filter(
      (file) =>
        file.type.startsWith("image/") ||
        file.type === "application/pdf"
    );

    const newFiles = allowed.map((file) => ({
      id: Math.random(),
      file,
      preview: file.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : "",
    }));

    setFiles((previous) => [...previous, ...newFiles]);
    setFinished(false);
  }

  function removeFile(id: number) {
    setFiles((previous) => {
      const file = previous.find((item) => item.id === id);
      if (file?.preview) URL.revokeObjectURL(file.preview);
      return previous.filter((item) => item.id !== id);
    });
  }

  function finish() {
    setFinished(true);
  }

  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#292B27]">
      <header className="flex items-center justify-between border-b border-[#292B27]/15 px-8 py-6 md:px-16">
        <Link href="/" className="text-xl tracking-[0.2em]">
          ATELIER <span className="text-[#606B4C]">27</span>
        </Link>
        <Link
          href="/"
          className="text-[10px] tracking-[0.2em] hover:text-[#606B4C]"
        >
          VOLTAR AO INÍCIO
        </Link>
      </header>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-[#606B4C]">
            ATELIER 27 — MATERIAL DE PROJETO
          </p>

          <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            Ideias também podem ser{" "}
            <span className="italic text-[#606B4C]">compartilhadas.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-[#77766B]">
            Fotografias, plantas, referências e inspirações ajudam a dar
            forma à sua visão. Reúna aqui os materiais que gostaria de
            compartilhar conosco.
          </p>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_280px]">
            <div>
              {!finished ? (
                <>
                  <div
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(event) => {
                      event.preventDefault();
                      setDragging(false);
                      addFiles(event.dataTransfer.files);
                    }}
                    onClick={() => inputRef.current?.click()}
                    className={`flex min-h-[300px] cursor-pointer flex-col items-center justify-center border border-dashed p-8 text-center transition ${
                      dragging
                        ? "border-[#606B4C] bg-[#606B4C]/10"
                        : "border-[#827B6B]/50 bg-white/40 hover:border-[#606B4C]"
                    }`}
                  >
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#606B4C]/40 text-3xl font-light text-[#606B4C]">
                      +
                    </div>

                    <h2 className="font-serif text-2xl italic">
                      Adicione seus arquivos
                    </h2>

                    <p className="mt-3 text-xs text-[#827B6B]">
                      Arraste os arquivos até aqui ou clique para selecionar.
                    </p>

                    <span className="mt-6 text-[9px] tracking-[0.2em] text-[#606B4C]">
                      SELECIONAR ARQUIVOS
                    </span>

                    <input
                      ref={inputRef}
                      type="file"
                      multiple
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={(event) => {
                        addFiles(event.target.files);
                        event.target.value = "";
                      }}
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap justify-between gap-3 text-[9px] tracking-[0.12em] text-[#827B6B]">
                    <span>FORMATOS: JPG, PNG, WEBP E PDF</span>
                    <span>{files.length} ARQUIVO(S) SELECIONADO(S)</span>
                  </div>

                  {files.length > 0 && (
                    <div className="mt-12">
                      <div className="mb-6 flex items-center justify-between border-b border-[#292B27]/15 pb-4">
                        <h3 className="font-serif text-2xl">
                          Materiais selecionados
                        </h3>
                        <span className="text-[10px] text-[#827B6B]">
                          {files.length} ITENS
                        </span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {files.map((item) => (
                          <div
                            key={item.id}
                            className="flex min-w-0 items-center gap-4 border border-[#292B27]/10 bg-white/50 p-3"
                          >
                            {item.preview ? (
                              <img
                                src={item.preview}
                                alt={item.file.name}
                                className="h-20 w-20 shrink-0 object-cover"
                              />
                            ) : (
                              <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#D9CFB9] font-serif text-xl">
                                PDF
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs">
                                {item.file.name}
                              </p>
                              <p className="mt-2 text-[10px] text-[#827B6B]">
                                {(item.file.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                              <button
                                type="button"
                                onClick={() => removeFile(item.id)}
                                className="mt-3 text-[9px] tracking-widest text-[#606B4C] hover:underline"
                              >
                                REMOVER
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={finish}
                    disabled={files.length === 0}
                    className="mt-10 flex w-full items-center justify-between bg-[#606B4C] px-7 py-5 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#4C573B] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    CONCLUIR DEMONSTRAÇÃO
                    <span className="text-lg">↗</span>
                  </button>
                </>
              ) : (
                <div className="border border-[#292B27]/15 bg-white/50 px-8 py-20 text-center">
                  <span className="font-serif text-5xl italic text-[#606B4C]">
                    27
                  </span>
                  <h2 className="mt-6 font-serif text-4xl italic">
                    Materiais organizados.
                  </h2>
                  <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#77766B]">
                    Você selecionou {files.length} arquivo(s). Esta é uma
                    demonstração visual: os materiais permanecem apenas
                    nesta sessão e não foram enviados ao escritório.
                  </p>
                  <button
                    onClick={() => setFinished(false)}
                    className="mt-9 border border-[#606B4C] px-8 py-4 text-[10px] tracking-[0.2em] text-[#606B4C] hover:bg-[#606B4C] hover:text-white"
                  >
                    VOLTAR AOS ARQUIVOS
                  </button>
                </div>
              )}
            </div>

            <aside className="border-t border-[#292B27]/20 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-[10px] tracking-[0.2em] text-[#606B4C]">
                GUIA DE REFERÊNCIAS
              </p>

              <div className="mt-8 space-y-8">
                <div>
                  <span className="font-serif text-2xl italic">01</span>
                  <h3 className="mt-2 text-xs">Fotografias</h3>
                  <p className="mt-2 text-xs leading-6 text-[#827B6B]">
                    Imagens atuais do espaço, ambientes ou terrenos.
                  </p>
                </div>

                <div>
                  <span className="font-serif text-2xl italic">02</span>
                  <h3 className="mt-2 text-xs">Inspirações</h3>
                  <p className="mt-2 text-xs leading-6 text-[#827B6B]">
                    Referências de arquitetura, cores, móveis e materiais.
                  </p>
                </div>

                <div>
                  <span className="font-serif text-2xl italic">03</span>
                  <h3 className="mt-2 text-xs">Documentos</h3>
                  <p className="mt-2 text-xs leading-6 text-[#827B6B]">
                    Plantas, desenhos técnicos e arquivos em PDF.
                  </p>
                </div>
              </div>

              <div className="mt-12 border-t border-[#292B27]/15 pt-6">
                <p className="font-serif text-xl italic text-[#606B4C]">
                  Cada detalhe importa.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <footer className="flex flex-col justify-between gap-3 border-t border-[#292B27]/15 px-8 py-7 text-[9px] tracking-[0.2em] text-[#827B6B] md:flex-row md:px-16">
        <span>© 2026 ATELIER 27</span>
        <span>ARCHITECTURE WITH IDENTITY.</span>
      </footer>
    </main>
  );
}
