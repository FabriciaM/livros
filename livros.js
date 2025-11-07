const container = document.querySelector(".container");

fetch("./livros.json")
  .then((response) => response.json())
  .then((data) => {
    let ficcao = data.ficcao;
    ficcao.forEach((ficcao) => {
      const itemDiv = document.createElement("div");
      itemDiv.classList.add("ficcao");

      const tituloDiv = document.createElement("div");
      tituloDiv.classList.add("titulo");
      tituloDiv.textContent = ficcao.titulo;
      itemDiv.appendChild(tituloDiv);

      const autorDiv = document.createElement("div");
      autorDiv.classList.add("autor");
      autorDiv.textContent = ficcao.autor;
      itemDiv.appendChild(autorDiv);

      const img = document.createElement("img");
      img.src = ficcao.img;
      itemDiv.appendChild(img);

      const anoDiv = document.createElement("div");
      anoDiv.classList.add("ano");
      anoDiv.textContent = ficcao.ano_publicacao;
      itemDiv.appendChild(anoDiv);

      const descricaoDiv = document.createElement("div");
      descricaoDiv.classList.add("descricao");
      descricaoDiv.textContent = ficcao.descricao;
      itemDiv.appendChild(descricaoDiv);

      const palavrasDiv = document.createElement("div");
      palavrasDiv.classList.add("palavras");
      palavrasDiv.textContent = ficcao.palavras_chave;
      itemDiv.appendChild(palavrasDiv);

      const outrosDiv = document.createElement("div");
      outrosDiv.classList.add("outros");
      outrosDiv.textContent = ficcao.outros;
      itemDiv.appendChild(outrosDiv);

      container.appendChild(itemDiv);
    });

    let nao_ficcao = data.nao_ficcao;
    nao_ficcao.forEach((nao_ficcao) => {
      const itemDiv = document.createElement("div");
      itemDiv.classList.add("nao_ficcao");

      const tituloDiv = document.createElement("div");
      tituloDiv.classList.add("titulo");
      tituloDiv.textContent = nao_ficcao.titulo;
      itemDiv.appendChild(tituloDiv);

      const autorDiv = document.createElement("div");
      autorDiv.classList.add("autor");
      autorDiv.textContent = nao_ficcao.autor;
      itemDiv.appendChild(autorDiv);

      const img = document.createElement("img");
      img.src = nao_ficcao.img;
      itemDiv.appendChild(img);

      const anoDiv = document.createElement("div");
      anoDiv.classList.add("ano");
      anoDiv.textContent = nao_ficcao.ano_publicacao;
      itemDiv.appendChild(anoDiv);

      const descricaoDiv = document.createElement("div");
      descricaoDiv.classList.add("descricao");
      descricaoDiv.textContent = nao_ficcao.descricao;
      itemDiv.appendChild(descricaoDiv);

      const palavrasDiv = document.createElement("div");
      palavrasDiv.classList.add("palavras");
      palavrasDiv.textContent = nao_ficcao.palavras_chave;
      itemDiv.appendChild(palavrasDiv);

      const outrosDiv = document.createElement("div");
      outrosDiv.classList.add("outros");
      outrosDiv.textContent = nao_ficcao.outros;
      itemDiv.appendChild(outrosDiv);

      container.appendChild(itemDiv);
    });

    let infantil = data.infantil;
    infantil.forEach((infantil) => {
      const itemDiv = document.createElement("div");
      itemDiv.classList.add("infantil");

      const tituloDiv = document.createElement("div");
      tituloDiv.classList.add("titulo");
      tituloDiv.textContent = infantil.titulo;
      itemDiv.appendChild(tituloDiv);

      const autorDiv = document.createElement("div");
      autorDiv.classList.add("autor");
      autorDiv.textContent = infantil.autor;
      itemDiv.appendChild(autorDiv);

      const img = document.createElement("img");
      img.src = infantil.img;
      itemDiv.appendChild(img);

      const anoDiv = document.createElement("div");
      anoDiv.classList.add("ano");
      anoDiv.textContent = infantil.ano_publicacao;
      itemDiv.appendChild(anoDiv);

      const descricaoDiv = document.createElement("div");
      descricaoDiv.classList.add("descricao");
      descricaoDiv.textContent = infantil.descricao;
      itemDiv.appendChild(descricaoDiv);

      const palavrasDiv = document.createElement("div");
      palavrasDiv.classList.add("palavras");
      palavrasDiv.textContent = infantil.palavras_chave;
      itemDiv.appendChild(palavrasDiv);

      const outrosDiv = document.createElement("div");
      outrosDiv.classList.add("outros");
      outrosDiv.textContent = infantil.outros;
      itemDiv.appendChild(outrosDiv);

      container.appendChild(itemDiv);
    });

    let romance = data.romance;
    romance.forEach((romance) => {
      const itemDiv = document.createElement("div");
      itemDiv.classList.add("romance");

      const tituloDiv = document.createElement("div");
      tituloDiv.classList.add("titulo");
      tituloDiv.textContent = romance.titulo;
      itemDiv.appendChild(tituloDiv);

      const autorDiv = document.createElement("div");
      autorDiv.classList.add("autor");
      autorDiv.textContent = romance.autor;
      itemDiv.appendChild(autorDiv);

      const img = document.createElement("img");
      img.src = romance.img;
      itemDiv.appendChild(img);

      const anoDiv = document.createElement("div");
      anoDiv.classList.add("ano");
      anoDiv.textContent = romance.ano_publicacao;
      itemDiv.appendChild(anoDiv);

      const descricaoDiv = document.createElement("div");
      descricaoDiv.classList.add("descricao");
      descricaoDiv.textContent = romance.descricao;
      itemDiv.appendChild(descricaoDiv);

      const palavrasDiv = document.createElement("div");
      palavrasDiv.classList.add("palavras");
      palavrasDiv.textContent = romance.palavras_chave;
      itemDiv.appendChild(palavrasDiv);

      const outrosDiv = document.createElement("div");
      outrosDiv.classList.add("outros");
      outrosDiv.textContent = romance.outros;
      itemDiv.appendChild(outrosDiv);

      container.appendChild(itemDiv);
    });
  });
