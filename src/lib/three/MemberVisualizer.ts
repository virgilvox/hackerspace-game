import * as THREE from 'three'
import { Member, memberArchetypes } from '@/stores/members'
import gsap from 'gsap'

export class MemberVisualizer {
  private group: THREE.Group
  private memberMeshes: Map<string, THREE.Mesh> = new Map()
  private connectionLines: Map<string, THREE.Line> = new Map()

  constructor() {
    this.group = new THREE.Group()
  }

  public createMemberMesh(member: Member): THREE.Mesh {
    const archetype = memberArchetypes[member.type]
    const color = new THREE.Color(archetype.color)

    const geometry = new THREE.SphereGeometry(0.5, 32, 32)
    const material = new THREE.MeshPhysicalMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.2,
      roughness: 0.3,
      metalness: 0.7,
      clearcoat: 1,
      clearcoatRoughness: 0.1
    })

    const mesh = new THREE.Mesh(geometry, material)
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.userData = {
      member,
      originalY: member.position?.y || 1,
      phase: Math.random() * Math.PI * 2,
      update: function(delta: number) {
        this.phase += delta
        mesh.position.y = this.originalY + Math.sin(this.phase) * 0.2
        mesh.rotation.y += delta * 0.5
      }
    }

    if (member.position) {
      mesh.position.set(member.position.x, member.position.y, member.position.z)
    }

    const label = this.createLabel(member.name, archetype.icon)
    label.position.y = 1
    mesh.add(label)

    this.memberMeshes.set(member.id, mesh)
    this.group.add(mesh)

    return mesh
  }

  private createLabel(name: string, icon: string): THREE.Sprite {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')!
    canvas.width = 256
    canvas.height = 64

    context.fillStyle = 'rgba(0, 0, 0, 0.7)'
    context.fillRect(0, 0, canvas.width, canvas.height)

    context.font = '24px Arial'
    context.fillStyle = '#ffffff'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(`${icon} ${name}`, canvas.width / 2, canvas.height / 2)

    const texture = new THREE.CanvasTexture(canvas)
    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true
    })

    const sprite = new THREE.Sprite(material)
    sprite.scale.set(2, 0.5, 1)

    return sprite
  }

  public createConnection(member1: Member, member2: Member, strength: number): THREE.Line {
    const key = `${member1.id}-${member2.id}`

    const mesh1 = this.memberMeshes.get(member1.id)
    const mesh2 = this.memberMeshes.get(member2.id)

    if (!mesh1 || !mesh2) return null as any

    const points = [mesh1.position, mesh2.position]
    const geometry = new THREE.BufferGeometry().setFromPoints(points)

    const color = strength > 70 ? 0x00d4aa : strength > 40 ? 0xffd166 : 0xef476f
    const material = new THREE.LineBasicMaterial({
      color,
      opacity: strength / 100,
      transparent: true,
      linewidth: Math.max(1, strength / 20)
    })

    const line = new THREE.Line(geometry, material)

    if (this.connectionLines.has(key)) {
      this.group.remove(this.connectionLines.get(key)!)
    }

    this.connectionLines.set(key, line)
    this.group.add(line)

    return line
  }

  public updateMemberPosition(memberId: string, position: THREE.Vector3, duration = 1): void {
    const mesh = this.memberMeshes.get(memberId)
    if (!mesh) return

    gsap.to(mesh.position, {
      x: position.x,
      y: position.y,
      z: position.z,
      duration,
      ease: 'power2.inOut'
    })

    mesh.userData.originalY = position.y
  }

  public highlightMember(memberId: string): void {
    const mesh = this.memberMeshes.get(memberId)
    if (!mesh) return

    const material = mesh.material as THREE.MeshPhysicalMaterial
    gsap.to(material, {
      emissiveIntensity: 0.8,
      duration: 0.3,
      yoyo: true,
      repeat: 2
    })
  }

  public removeMember(memberId: string): void {
    const mesh = this.memberMeshes.get(memberId)
    if (!mesh) return

    gsap.to(mesh.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.5,
      ease: 'power2.in',
      onComplete: () => {
        this.group.remove(mesh)
        this.memberMeshes.delete(memberId)

        mesh.geometry.dispose()
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach(m => m.dispose())
        } else {
          (mesh.material as THREE.Material).dispose()
        }
      }
    })

    this.connectionLines.forEach((line, key) => {
      if (key.includes(memberId)) {
        this.group.remove(line)
        this.connectionLines.delete(key)
        line.geometry.dispose()
        ;(line.material as THREE.Material).dispose()
      }
    })
  }

  public getGroup(): THREE.Group {
    return this.group
  }

  public dispose(): void {
    this.memberMeshes.forEach(mesh => {
      mesh.geometry.dispose()
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach(m => m.dispose())
      } else {
        (mesh.material as THREE.Material).dispose()
      }
    })

    this.connectionLines.forEach(line => {
      line.geometry.dispose()
      ;(line.material as THREE.Material).dispose()
    })

    this.memberMeshes.clear()
    this.connectionLines.clear()
  }
}