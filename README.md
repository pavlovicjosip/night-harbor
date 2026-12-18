# Night Harbor

![Night Harbor in the Claude desktop app, with example content](assets/preview.png)

A dark cyan look for the Claude desktop app: tinted near-black surfaces, a `#3edae8` accent, frosted panels and a slowly breathing art-deco harbor skyline with a sweeping searchlight as the backdrop. Dark mode only. The animation stops when the system's reduced-motion setting is on.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install night-harbor --marketplace pavlovicjosip/night-harbor
```

Answer `y` to add the marketplace, then pick a scope (user is first).

From a shell:

```
claude plugin install night-harbor --marketplace pavlovicjosip/night-harbor
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `pavlovicjosip/night-harbor`, then **Add plugin**.

## Tweaks

- **Readability:** raise the glass `opacity` (0.78) in `hooks/register.tsx`.
- **Skyline:** the backdrop is the SVG string in `hooks/scene.ts`.

## License

MIT. See [LICENSE](LICENSE).
