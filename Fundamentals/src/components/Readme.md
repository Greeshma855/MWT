# Components Overview

## ComponentA, ComponentB, ComponentC
Used to demonstrate how nested Components work & instead of using this technique useContext() can be used.
here prop drilling is used Prop drilling is the manual process of passing data through multiple layers of components to reach a nested child. While it makes data flow easy to trace, it forces intermediate "middleman" components to handle props they don't actually use, leading to cluttered code and maintenance difficulties as the application grows.

## UseContextA, UseContextB, UseContextC, UserContext.
useContext solves this by providing a "teleportation" mechanism for data. By creating a central Context Provider, any component in the tree can instantly access shared data—like themes or user profiles—using the useContext hook, effectively bypassing the need for intermediate components to act as relays

## PostCard
Used to demonstrate:
- `useState`
- `useEffect`
- Conditional rendering
