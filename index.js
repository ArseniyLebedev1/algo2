class DependencyGraph {
  constructor() {
    this.graph = new Map(); 
  }

  addComponent(name) {
    if (!this.graph.has(name)) {
      this.graph.set(name, new Set());
    }
  }

  addDependency(from, to) {
    this.addComponent(from);
    this.addComponent(to);
    this.graph.get(from).add(to);
  }

 
  isAcyclic() {
    return this.getTopologicalOrder() !== null;
  }

  getTopologicalOrder() {
    const inDegree = new Map();


    for (const node of this.graph.keys()) {
      inDegree.set(node, 0);
    }


    for (const [node, deps] of this.graph.entries()) {
      for (const dep of deps) {
        inDegree.set(dep, inDegree.get(dep) + 1);
      }
    }

    const queue = [];
    for (const [node, degree] of inDegree.entries()) {
      if (degree === 0) queue.push(node);
    }

    const order = [];

    while (queue.length > 0) {
      const current = queue.shift();
      order.push(current);

      for (const dep of this.graph.get(current)) {
        inDegree.set(dep, inDegree.get(dep) - 1);
        if (inDegree.get(dep) === 0) {
          queue.push(dep);
        }
      }
    }


    if (order.length !== this.graph.size) {
      return null;
    }

    return order.reverse();
  }
}



class DependencyAnalyzer {
  constructor(graph) {
    this.graph = graph;
  }

  findDependenciesBFS(start) {
    const result = [];
    const visited = new Set();
    let queue = [start];

    visited.add(start);

    while (queue.length > 0) {
      const levelSize = queue.length;
      const level = [];

      for (let i = 0; i < levelSize; i++) {
        const current = queue.shift();

        for (const dep of this.graph.graph.get(current) || []) {
          if (!visited.has(dep)) {
            visited.add(dep);
            level.push(dep);
            queue.push(dep);
          }
        }
      }

      if (level.length > 0) {
        result.push(level);
      }
    }

    return result;
  }

  findDependenciesDFS(start) {
    const result = new Set();
    const visited = new Set();

    const dfs = (node) => {
      for (const dep of this.graph.graph.get(node) || []) {
        if (!visited.has(dep)) {
          visited.add(dep);
          result.add(dep);
          dfs(dep);
        }
      }
    };

    dfs(start);
    return result;
  }
}


