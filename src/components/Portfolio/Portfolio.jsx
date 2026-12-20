import React from 'react';
import { Toolbar } from '../Toolbar/Toolbar';
import { ProjectList } from '../ProjectList/ProjectList';
import './Portfolio.css';

export class Portfolio extends React.Component {
    state = {
        nameFilter: 'All',
    };

    onSelectFilter = (nameFilter) => {
        this.setState({ nameFilter: nameFilter });
    }

    render() {
        const allCategories = this.props.projectsList.map(project => project.category);
        const uniqueCategories = Array.from(new Set(allCategories));
        uniqueCategories.unshift("All");
        const projectsFilter = this.props.projectsList.filter(
            project => this.state.nameFilter === 'All' || project.category === this.state.nameFilter
        );

        return (
            <div className="portfolio">
                <Toolbar
                    filters={uniqueCategories}
                    selected={this.state.nameFilter}
                    onSelectFilter={this.onSelectFilter}
                />
                <ProjectList projects={projectsFilter} />
            </div>
        )
    }
}