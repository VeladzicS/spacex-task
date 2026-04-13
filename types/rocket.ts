export interface RocketMass {
  kg: number
  lb: number
}

export interface RocketDiameter {
  meters: number | null
  feet: number | null
}

export interface RocketEngines {
  number: number
  type: string
  version: string
  layout: string | null
  engine_loss_max: number | null
  propellant_1: string
  propellant_2: string
  thrust_sea_level: { kN: number; lbf: number }
  thrust_vacuum: { kN: number; lbf: number }
  thrust_to_weight: number
}

export interface RocketStage {
  reusable: boolean
  engines: number
  fuel_amount_tons: number
  burn_time_sec: number | null
  thrust: { kN: number; lbf: number }
}

export interface Rocket {
  id: string
  name: string
  type: string
  active: boolean
  stages: number
  boosters: number
  cost_per_launch: number
  success_rate_pct: number
  first_flight: string
  country: string
  company: string
  height: RocketDiameter
  diameter: RocketDiameter
  mass: RocketMass
  engines: RocketEngines
  first_stage: RocketStage & { reusable: boolean }
  second_stage: RocketStage & { payloads: { composite_fairing: { height: RocketDiameter; diameter: RocketDiameter }; option_1: string } }
  description: string
  wikipedia: string
  flickr_images: string[]
}
