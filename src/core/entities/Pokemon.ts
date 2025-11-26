export interface IPokemon{
  id?: number,
  name: string,
  hp: number,
  cp: number,
  taille: number,
  poids: number,
  picture: string,
  description: string,
  types: string[],
  created?: string
}

export class Pokemon{

  constructor(private readonly props: IPokemon){}

  get id(): number | null{
    return (this.props.id) ? this.props.id : null;
  }

  get name(): string{
    return this.props.name;
  }

  get hp(): number{
    return this.props.hp;
  }

  get cp(): number{
    return this.props.cp;
  }

  get taille(): number{
    return this.props.taille;
  }

  get poids(): number{
    return this.props.poids;
  }

  get picture(): string{
    return this.props.picture;
  }

  get types(): string[]{
    return this.props.types;
  }

  get description(): string{
    return this.props.description;
  }

  get created(): string | null{
    return (this.props.created) ? this.props.created : null;
  }

  create(props: Omit<IPokemon, 'id'| 'created'>): Pokemon{
    if(!props)
      throw new Error(`Les propriétés du pokémon n'ont pas été transmises`);

    return new Pokemon({...props})
  }

  update(props: Omit<IPokemon, 'id'| 'created'>): Pokemon{
    if(!props)
      throw new Error(`Les propriétés du pokémon n'ont pas été transmises`);

    return new Pokemon({
      ...this.props,
      name: props.name,
      hp: props.hp,
      cp: props.cp,
      taille: props.taille,
      picture: props.picture,
      poids: props.poids,
      description: props.description,
      types: props.types,
    })
  }

  toObject(): IPokemon{
    return {...this.props};
  }
}